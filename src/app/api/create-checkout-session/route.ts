import type { CartItems } from "@/features/carts";
import { stripe } from "@/lib/stripe";
import { createClient } from "@/lib/supabase/server";
import { getURL } from "@/lib/utils";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { z } from "zod";
import { createId } from "@paralleldrive/cuid2";

const LOCALE_CURRENCY_MAP: Record<string, string> = {
  en: "usd",
  ar: "aed",
};

const orderProductsSchema = z.object({
  orderProducts: z.record(z.object({ quantity: z.number().min(1) })),
  guest: z.boolean(),
  locale: z.string().optional(),
});

type OrderProducts = CartItems;

type ProductRow = {
  id: string;
  name: string;
  price: string;
  [key: string]: unknown;
};

export async function POST(request: Request) {
  const body = (await request.json()) as {
    orderProducts: OrderProducts;
    guest: boolean;
    locale?: string;
  };

  const validation = orderProductsSchema.safeParse(body);
  if (!validation.success)
    return new NextResponse(JSON.stringify("Invalid data format."), {
      status: 400,
    });

  const cookieStore = cookies();
  const supabase = createClient({ cookieStore });

  try {
    const currency = LOCALE_CURRENCY_MAP[body.locale ?? "en"] ?? "usd";
    const productIds = Object.keys(body.orderProducts);

    const { data: products, error: productsError } = await supabase
      .from("products")
      .select("id, name, price")
      .in("id", productIds);

    if (productsError) throw new Error(productsError.message);

    const productsQuantity = (products as ProductRow[]).map((product) => ({
      ...product,
      quantity: body.orderProducts[product.id].quantity,
    }));

    const amount = productsQuantity.reduce(
      (acc, cur) => acc + cur.quantity * parseFloat(cur.price),
      0,
    );

    let userId: string | null = null;
    if (!body.guest) {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (user) {
        userId = user.id;
        await supabase.from("profiles").upsert(
          {
            id: user.id,
            email: user.email ?? null,
            name: user.user_metadata?.name ?? null,
          },
          { onConflict: "id", ignoreDuplicates: true },
        );
      }
    }

    const orderId = createId();

    const { error: orderError } = await supabase.from("orders").insert({
      id: orderId,
      user_id: userId,
      currency,
      amount: `${amount}`,
      order_status: "pending",
      payment_status: "unpaid",
      payment_method: "card",
    });

    if (orderError) throw new Error(orderError.message);

    const { error: linesError } = await supabase.from("order_lines").insert(
      productsQuantity.map(({ id, quantity, price }) => ({
        id: createId(),
        product_id: id,
        quantity,
        price: `${price}`,
        orderId,
      })),
    );

    if (linesError) throw new Error(linesError.message);

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      billing_address_collection: "required",
      client_reference_id: orderId,
      line_items: productsQuantity.map(({ name, price, quantity }) => ({
        price_data: {
          currency,
          product_data: { name },
          unit_amount: parseFloat(price) * 100,
        },
        quantity,
      })),
      mode: "payment",
      allow_promotion_codes: true,
      success_url: `${getURL()}orders/${orderId}`,
      cancel_url: `${getURL()}cart`,
    });

    return NextResponse.json({ url: session.url });
  } catch (err: any) {
    console.error("[checkout]", err?.message);
    return new NextResponse("Internal Error", { status: 500 });
  }
}
