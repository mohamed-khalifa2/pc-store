import type { Metadata } from "next";
import { Suspense } from "react";

import { ProductDetail } from "@/features/products/components/ProductDetail";
import { ProductDetailSkeleton } from "@/features/products/components/ProductDetailSkeleton";
import { buildProductMetadata } from "@/features/products/lib/product-metadata";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  return buildProductMetadata(slug);
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;

  return (
    <Suspense fallback={<ProductDetailSkeleton />}>
      <ProductDetail slug={slug} />
    </Suspense>
  );
}
