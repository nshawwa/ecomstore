import { getPublicUrl } from "@/lib/storage";
import { createClient } from "@/lib/supabase/server";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } },
) {
  const cookieStore = cookies();
  const supabase = createClient({ cookieStore });

  const { data: media, error } = await supabase
    .from("medias")
    .select("*")
    .eq("id", params.id)
    .single();

  if (error || !media)
    return NextResponse.json({ message: "Media not found." }, { status: 404 });

  return NextResponse.json(
    { data: media, preview: getPublicUrl(media.key) },
    { status: 200 },
  );
}
