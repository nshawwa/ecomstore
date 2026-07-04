"use server";

import createClient from "@/lib/supabase/server";
import { cookies } from "next/headers";

export const createProductAction = async (product: Record<string, unknown>) => {
  const cookieStore = cookies();
  const supabase = createClient({ cookieStore, isAdmin: true });
  const { data, error } = await supabase
    .from("products")
    .insert(product)
    .select()
    .single();
  if (error) throw new Error(error.message);
  return data;
};

export const updateProductAction = async (
  productId: string,
  product: Record<string, unknown>,
) => {
  const cookieStore = cookies();
  const supabase = createClient({ cookieStore, isAdmin: true });
  const { data, error } = await supabase
    .from("products")
    .update(product)
    .eq("id", productId)
    .select()
    .single();
  if (error) throw new Error(error.message);
  return data;
};

export const getProductsByIds = async (productIds: string[]) => {
  const cookieStore = cookies();
  const supabase = createClient({ cookieStore });
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .in("id", productIds);
  if (error) throw new Error(error.message);
  return data ?? [];
};
