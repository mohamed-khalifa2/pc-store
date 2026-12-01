export type BundleDefinition = {
  id: string;
  slug: string;
  name: string;
  description: string;
  tag: string;
  discountPercent: number;
  productSlugs: readonly string[];
};
