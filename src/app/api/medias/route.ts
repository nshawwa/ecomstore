import { uploadFile } from "@/lib/storage";
import { createClient } from "@/lib/supabase/server";
import { mediaSchema } from "@/validations/medias";
import { nanoid } from "nanoid";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

export async function POST(request: NextRequest) {
  const formData = await request.formData();
  const data = Object.fromEntries(formData) as z.infer<typeof mediaSchema>;
  const validation = mediaSchema.safeParse(data);

  if (validation.success === false) {
    return NextResponse.json(validation.error.format(), { status: 400 });
  }

  const cookieStore = cookies();
  const supabase = createClient({ cookieStore, isAdmin: true });

  let statusCode = 201;
  let errorMessage = "Unexpected Error";

  const uploadResponse = await Promise.all(
    Object.entries(data).map(async ([, file]) => {
      const fileExtension = file.type.split("/")[1];
      const key = `public/${nanoid()}.${fileExtension}`;

      try {
        const buffer = Buffer.from(await file.arrayBuffer());
        await uploadFile(key, buffer, file.type);

        const { error } = await supabase
          .from("medias")
          .insert({ alt: file.name, key });

        if (error) throw new Error(error.message);

        return key;
      } catch (err: any) {
        statusCode = 400;
        errorMessage = err.message;
        return { message: err.message };
      }
    }),
  );

  return statusCode >= 300
    ? NextResponse.json({ message: errorMessage }, { status: statusCode })
    : NextResponse.json(uploadResponse, { status: statusCode });
}
