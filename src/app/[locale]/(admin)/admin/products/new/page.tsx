import React, { Suspense } from "react";
import AdminShell from "@/components/admin/AdminShell";
import { ProductForm } from "@/features/products";

async function NewProjectPage() {
  return (
    <AdminShell
      heading="Add Product"
      description="Fill in the fields below and press Add Product to save."
    >
      <Suspense>
        <ProductForm />
      </Suspense>
    </AdminShell>
  );
}

export default NewProjectPage;
