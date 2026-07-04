"use server";

import createClient from "@/lib/supabase/server";
import { cookies } from "next/headers";

export const listCollectionsAction = async () => {
  const cookieStore = cookies();
  const supabase = createClient({ cookieStore });
  const { data } = await supabase.from("collections").select("*");
  return data ?? [];
};
