"use server";

import createClient from "@/lib/supabase/server";
import { cookies } from "next/headers";

export async function getMedia(id: string) {
  const cookieStore = cookies();
  const supabase = createClient({ cookieStore });
  const { data } = await supabase
    .from("medias")
    .select("*")
    .eq("id", id)
    .single();
  return data;
}
