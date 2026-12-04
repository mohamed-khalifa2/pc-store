import { HeroIcon, type HeroIconName } from "@/features/scroll-hero/components/HeroIcon";

const FEATURES: readonly { icon: HeroIconName; label: string }[] = [
  { icon: "cpu", label: "Latest generation CPUs" },
  { icon: "gpu", label: "Graphics that deliver" },
  { icon: "cooling", label: "Quiet, focused cooling" },
  { icon: "delivery", label: "Fast, careful delivery" },
];

export function HeroFeatureIcons() {
  return (
    <div className="border-surface-800 max-w-container-store relative mx-auto grid grid-cols-2 border-t px-5 sm:grid-cols-4 sm:px-8 lg:px-12">
      {FEATURES.map((feature) => (
        <div
          key={feature.label}
          className="border-surface-800/60 flex items-center gap-2 border-b py-1.5 sm:gap-3 sm:border-b-0 sm:py-4 lg:py-5"
        >
          <span className="text-accent">
            <HeroIcon name={feature.icon} className="size-5 sm:size-6" />
          </span>
          <span className="text-surface-200 text-[0.65rem] font-black tracking-[0.14em] uppercase sm:text-[0.7rem]">
            {feature.label}
          </span>
        </div>
      ))}
    </div>
  );
}
