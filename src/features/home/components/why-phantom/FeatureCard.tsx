"use client";

import type { ComponentType, SVGProps } from "react";

import { Badge } from "@/components/ui/Badge";
import { LinkButton } from "@/components/ui/LinkButton";
import { ArrowUpRightIcon } from "@/components/ui/icons/ArrowUpRightIcon";
import { MessageCircleIcon } from "@/components/ui/icons/MessageCircleIcon";
import { ShieldCheckIcon } from "@/components/ui/icons/ShieldCheckIcon";
import { TruckIcon } from "@/components/ui/icons/TruckIcon";
import { WrenchIcon } from "@/components/ui/icons/WrenchIcon";
import { useSpotlight } from "@/hooks/useSpotlight";
import { cn } from "@/lib/utils/cn";

import type { WhyPhantomFeature, WhyPhantomIcon } from "./features.data";

const FEATURE_ICONS: Record<WhyPhantomIcon, ComponentType<SVGProps<SVGSVGElement>>> = {
  shield: ShieldCheckIcon,
  truck: TruckIcon,
  message: MessageCircleIcon,
  wrench: WrenchIcon,
};

const CARD_BASE =
  "group hover:border-accent/60 hover:shadow-accent/40 relative isolate flex h-full flex-col gap-6 overflow-hidden rounded-2xl border p-7 transition duration-300 ease-out hover:shadow-[0_24px_60px_-30px] motion-safe:hover:-translate-y-1 motion-reduce:transition-none sm:p-8";

const CARD_VARIANTS = {
  default: "border-white/10 bg-linear-to-b from-white/[0.03] to-transparent",
  featured: "border-accent/25 bg-linear-to-br from-accent/[0.07] via-white/[0.02] to-transparent",
  compact: "border-white/10 bg-linear-to-b from-white/[0.03] to-transparent",
} as const;

/** Compact cards turn horizontal on desktop so two can share one bento row. */
const COMPACT_CARD = "lg:flex-row lg:items-center lg:gap-4 lg:p-4";
const COMPACT_HEADER = "lg:shrink-0 lg:flex-col lg:items-center lg:gap-1.5";
const COMPACT_BODY = "lg:flex lg:min-w-0 lg:flex-1 lg:flex-col lg:gap-1.5";

export type FeatureCardVariant = keyof typeof CARD_VARIANTS;

type FeatureCardProps = {
  feature: WhyPhantomFeature;
  index: number;
  variant?: FeatureCardVariant;
  actionHref?: string | null;
};

export function FeatureCard({
  feature,
  index,
  variant = "default",
  actionHref = null,
}: FeatureCardProps) {
  const Icon = FEATURE_ICONS[feature.icon];
  const label = String(index + 1).padStart(2, "0");
  const { ref, onMouseEnter, onMouseMove, onMouseLeave } = useSpotlight<HTMLDivElement>();
  const isCompact = variant === "compact";
  const showAction = variant === "featured" && Boolean(actionHref) && Boolean(feature.ctaLabel);

  return (
    <div
      ref={ref}
      onMouseEnter={onMouseEnter}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className={cn(CARD_BASE, CARD_VARIANTS[variant], isCompact && COMPACT_CARD)}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(300px_circle_at_var(--x,50%)_var(--y,50%),var(--color-accent),transparent_60%)] opacity-[var(--spotlight-opacity,0)] transition-opacity duration-300 motion-reduce:transition-none"
      />
      <div className={cn("flex items-start justify-between gap-4", isCompact && COMPACT_HEADER)}>
        <span
          className={cn(
            "bg-accent/10 text-accent shadow-accent/30 group-hover:bg-accent group-hover:text-black-950 grid size-12 place-items-center rounded-xl shadow-[0_0_28px_-8px] transition duration-300 motion-reduce:transition-none",
            isCompact && "lg:size-10",
          )}
        >
          <Icon className={cn("size-6", isCompact && "lg:size-5")} aria-hidden="true" />
        </span>
        <span className="text-surface-500 font-mono text-xs font-bold tracking-[0.2em]">
          {label}
        </span>
      </div>
      <div className={cn("contents", isCompact && COMPACT_BODY)}>
        <div className={cn("space-y-2", isCompact && "lg:space-y-1")}>
          <h3
            className={cn(
              "text-lg font-black tracking-tight text-white",
              isCompact && "lg:text-base",
            )}
          >
            {feature.title}
          </h3>
          <p className={cn("text-sm leading-relaxed text-white/60", isCompact && "lg:text-xs")}>
            {feature.description}
          </p>
        </div>
        <div
          className={cn(
            "mt-auto flex flex-wrap items-center justify-between gap-4",
            isCompact && "lg:mt-0",
          )}
        >
          <Badge tone="accent">{feature.stat}</Badge>
          {showAction ? (
            <LinkButton
              href={actionHref ?? "#"}
              target="_blank"
              rel="noopener noreferrer"
              size="md"
              className="focus-visible:ring-accent focus-visible:ring-offset-black-950 focus-visible:ring-2 focus-visible:ring-offset-2"
            >
              {feature.ctaLabel}
              <ArrowUpRightIcon className="size-4" aria-hidden="true" />
            </LinkButton>
          ) : null}
        </div>
      </div>
    </div>
  );
}
