import AdminShell from "@/components/admin/AdminShell";
import { ProductForm } from "@/features/products";
import createClient from "@/lib/supabase/server";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { Suspense } from "react";

type EditProjectPageProps = {
  params: { productId: string };
};

async function EditProjectPage({
  params: { productId },
}: EditProjectPageProps) {
  const cookieStore = cookies();
  const supabase = createClient({ cookieStore, isAdmin: true });

  const { data: product, error } = await supabase
    .from("products")
    .select("*")
    .eq("id", productId)
    .single();

  if (error || !product) return notFound();

  return (
    <AdminShell
      heading="Edit Product"
      description="Update the fields below and save changes."
    >
      <Suspense>
        <ProductForm product={product} />
      </Suspense>
    </AdminShell>
  );
}

export default EditProjectPage;
