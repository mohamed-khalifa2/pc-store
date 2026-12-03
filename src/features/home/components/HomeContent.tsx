import { getActiveBanners } from "@/features/banners/queries/get-active-banners";
import { BundlesSection } from "@/features/bundles/components/BundlesSection";
import { getBundles } from "@/features/bundles/queries/get-bundles";
import { getFeaturedCategories } from "@/features/categories/queries/get-featured-categories";
import { HomeJsonLd } from "@/features/home/components/HomeJsonLd";
import { WhyPhantomSection } from "@/features/home/components/why-phantom/WhyPhantomSection";
import { HOME_LAYOUT } from "@/features/home/config/layout";
import { BannersSection } from "@/features/home/sections/BannersSection";
import { BuildCtaBand } from "@/features/home/sections/BuildCtaBand";
import { FeaturedCategoriesSection } from "@/features/home/sections/FeaturedCategoriesSection";
import { FeaturedProductsSection } from "@/features/home/sections/FeaturedProductsSection";
import { FooterCtaSection } from "@/features/home/sections/FooterCtaSection";
import { HomeHeroSection } from "@/features/home/sections/HomeHeroSection";
import { NewArrivalsSection } from "@/features/home/sections/NewArrivalsSection";
import { NewsletterSection } from "@/features/home/sections/NewsletterSection";
import { OurStorySection } from "@/features/home/sections/OurStorySection";
import { getFeaturedProducts } from "@/features/products/queries/get-featured-products";
import { getNewArrivals } from "@/features/products/queries/get-new-arrivals";
import { SITE_CONTENT_KEYS } from "@/features/site-content/config/keys";
import { getSiteText } from "@/features/site-content/lib/get-site-text";
import { getSiteContent } from "@/features/site-content/queries/get-site-content";
import { whatsappUrl } from "@/lib/format/whatsapp-url";

export async function HomeContent() {
  const [content, allBanners, products, newArrivals, bundles, categories] = await Promise.all([
    getSiteContent(),
    getActiveBanners(),
    getFeaturedProducts(HOME_LAYOUT.featuredProducts.limit),
    getNewArrivals(HOME_LAYOUT.newArrivals.limit),
    getBundles(),
    getFeaturedCategories(),
  ]);
  const banners = allBanners.slice(0, HOME_LAYOUT.banners.limit).map((banner, index) => ({
    ...banner,
    variant: HOME_LAYOUT.banners.variants[index % HOME_LAYOUT.banners.variants.length],
  }));
  const email = getSiteText(content, SITE_CONTENT_KEYS.email, "");
  const supportHref =
    whatsappUrl(getSiteText(content, SITE_CONTENT_KEYS.phone, "")) ??
    (email ? `mailto:${email}` : null);

  return (
    <>
      <HomeJsonLd content={content} />
      <HomeHeroSection content={content} />
      <BannersSection banners={banners} />
      <NewArrivalsSection products={newArrivals} />
      <FeaturedProductsSection products={products} />
      {bundles.length > 0 ? <BundlesSection bundles={bundles} /> : null}
      <FeaturedCategoriesSection categories={categories} />
      <WhyPhantomSection supportHref={supportHref} />
      <BuildCtaBand />
      <OurStorySection />
      <NewsletterSection />
      <FooterCtaSection />
    </>
  );
}
