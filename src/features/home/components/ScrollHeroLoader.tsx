"use client";

import dynamic from "next/dynamic";

import { HomeHeroSkeleton } from "@/features/home/components/HomeHeroSkeleton";
import { HERO_STEPS, type HeroStep } from "@/features/scroll-hero/config/steps";

const ScrollHero = dynamic(
  () => import("@/features/scroll-hero/components/ScrollHero").then((module) => module.ScrollHero),
  { ssr: false, loading: () => <HomeHeroSkeleton /> },
);

type ScrollHeroLoaderProps = {
  title?: string | null;
  subtitle?: string | null;
  imageSrc?: string;
  imageAlt?: string;
  steps?: readonly HeroStep[];
};

export function ScrollHeroLoader({
  title,
  subtitle,
  imageSrc,
  imageAlt,
  steps = HERO_STEPS,
}: ScrollHeroLoaderProps) {
  return (
    <ScrollHero
      title={title}
      subtitle={subtitle}
      imageSrc={imageSrc}
      imageAlt={imageAlt}
      steps={steps}
    />
  );
}
