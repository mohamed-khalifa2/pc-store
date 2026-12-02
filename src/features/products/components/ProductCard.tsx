import Link from "next/link";

import { Badge } from "@/components/ui/Badge";
import { ArrowUpRightIcon } from "@/components/ui/icons/ArrowUpRightIcon";
import { ROUTES } from "@/lib/constants";
import { formatEgp } from "@/lib/format/currency";

import { ProductCardImage } from "@/features/products/components/ProductCardImage";
import { PRODUCT_COPY } from "@/features/products/config/copy";
import type { ProductCardData } from "@/features/products/types";

type ProductCardProps = {
  product: ProductCardData;
};

export function ProductCard({ product }: ProductCardProps) {
  const onSale = product.compareAtPrice !== null && product.compareAtPrice > product.priceEgp;

  return (
    <Link
      href={ROUTES.product(product.slug)}
      className="rounded-card border-surface-800 bg-surface-900/60 group hover:border-accent ease-[var(--ease-out-expo)]-strong hover:shadow-card-hover relative block border p-4 transition-[transform,border-color,box-shadow] transition-colors duration-[var(--duration-normal)] ease-[var(--ease-out-expo)] hover:-translate-y-1 focus-visible:-translate-y-1"
    >
      <div className="bg-surface-800 relative aspect-[4/3] overflow-hidden rounded-xl">
        <ProductCardImage src={product.imageUrl} alt={product.name} />
        <div
          aria-hidden="true"
          className="from-black-950/70 pointer-events-none absolute inset-0 bg-gradient-to-t to-transparent opacity-60"
        />
        {onSale && <Badge className="absolute top-3 left-3">{PRODUCT_COPY.saleBadge}</Badge>}
        <span
          aria-hidden="true"
          className="bg-black-950/80 text-accent absolute right-3 bottom-3 grid size-9 place-items-center rounded-full opacity-0 transition-opacity duration-[var(--duration-normal)] group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          <ArrowUpRightIcon />
        </span>
      </div>

      <div className="mt-4 space-y-2">
        <h3 className="text-base font-black text-white">{product.name}</h3>
        {product.description && (
          <p className="text-surface-400 line-clamp-2 text-sm leading-relaxed">
            {product.description}
          </p>
        )}
        <div className="flex items-baseline gap-3">
          <span className="text-accent text-lg font-black">{formatEgp(product.priceEgp)}</span>
          {onSale && product.compareAtPrice !== null && (
            <s className="text-surface-400 text-sm">{formatEgp(product.compareAtPrice)}</s>
          )}
        </div>
        <p className="text-surface-400 text-xs font-bold tracking-[0.14em] uppercase">
          {product.stock > 0
            ? `${product.stock} ${PRODUCT_COPY.inStockStatus}`
            : PRODUCT_COPY.outOfStock}
        </p>
      </div>
    </Link>
  );
}
