"use client";

import dynamic from "next/dynamic";

const ProductForm = dynamic(
  () => import("@/components/admin/ProductForm"),
  { ssr: false }
);

export default function CreateProductPage() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">
        Add New Product
      </h1>
      <div className="max-w-2xl bg-white rounded-lg shadow p-6">
        <ProductForm />
      </div>
    </div>
  );
}