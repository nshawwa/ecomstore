import { env } from "@/env.mjs";
import { stripe } from "@/lib/stripe";
import { createClient } from "@/lib/supabase/server";
import { cookies } from "next/headers";
import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

const relevantEvents = new Set([
  "product.created",
  "product.updated",
  "price.created",
  "price.updated",
  "payment_intent.succeeded",
  "checkout.session.completed",
]);

export async function POST(request: NextRequest) {
  const body = await request.text();
  const sig = headers().get("Stripe-Signature");
  const webhookSecret = env.STRIPE_WEBHOOK_SECERT_KEY;

  let event: Stripe.Event;
  try {
    if (!sig || !webhookSecret) return;
    event = stripe.webhooks.constructEvent(body, sig, webhookSecret);
  } catch (err: any) {
    return new NextResponse(`Webhook Error: ${err.message}`, { status: 400 });
  }

  if (relevantEvents.has(event.type)) {
    const cookieStore = cookies();
    const supabase = createClient({ cookieStore, isAdmin: true });

    try {
      switch (event.type) {
        case "product.created":
          break;

        case "payment_intent.succeeded":
          break;

        case "checkout.session.completed": {
          const checkoutSession = event.data.object as Stripe.Checkout.Session;

          if (checkoutSession.status === "complete") {
            const customer_details = checkoutSession.customer_details;

            const { data: insertedAddress, error: addrError } = await supabase
              .from("address")
              .insert({
                city: customer_details.address.city,
                country: customer_details.address.country,
                line1: customer_details.address.line1,
                line2: customer_details.address.line2,
                postal_code: customer_details.address.postal_code,
                state: customer_details.address.state,
              })
              .select("id")
              .single();

            if (addrError) throw new Error(addrError.message);

            const { error: orderError } = await supabase
              .from("orders")
              .update({
                amount: `${checkoutSession.amount_total / 100}`,
                email: customer_details.email,
                name: customer_details.name,
                order_status: "PREPARING",
                stripe_payment_intent_id:
                  checkoutSession.payment_intent?.toString(),
                payment_status: checkoutSession.payment_status,
                payment_method: checkoutSession.payment_method_types[0],
                addressId: insertedAddress.id,
              })
              .eq("id", checkoutSession.client_reference_id);

            if (orderError) throw new Error(orderError.message);
          } else {
            const { error } = await supabase
              .from("orders")
              .update({
                order_status: "canceled",
                stripe_payment_intent_id:
                  checkoutSession.payment_intent?.toString(),
                payment_status: checkoutSession.payment_status,
              })
              .eq("id", checkoutSession.client_reference_id);

            if (error) throw new Error(error.message);
          }
          break;
        }

        default:
          throw new Error("Unhandled relevant event!");
      }
    } catch (error) {
      console.error(error);
      return new NextResponse(
        'Webhook error: "Webhook handler failed. View logs."',
        { status: 400 },
      );
    }
  }

  return NextResponse.json({ received: true }, { status: 200 });
}
