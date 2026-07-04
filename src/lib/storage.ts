import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";

const BUCKET = "medias";

export async function uploadFile(
  key: string,
  body: Buffer,
  contentType: string,
): Promise<void> {
  const cookieStore = cookies();
  const supabase = createClient({ cookieStore, isAdmin: true });

  const { error } = await supabase.storage
    .from(BUCKET)
    .upload(key, body, { contentType, upsert: false });

  if (error) throw new Error(error.message);
}

export function getPublicUrl(key: string): string {
  const projectRef = process.env.NEXT_PUBLIC_SUPABASE_PROJECT_REF!;
  return `https://${projectRef}.supabase.co/storage/v1/object/public/${BUCKET}/${key}`;
}

export const STORAGE_BUCKET = BUCKET;
