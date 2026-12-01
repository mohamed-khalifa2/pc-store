"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";

import { cn } from "@/lib/utils/cn";

type FadeImageProps = ImageProps & {
  wrapperClassName?: string;
};

export function FadeImage({ className, wrapperClassName, onLoad, alt, ...props }: FadeImageProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={cn("bg-surface-800 overflow-hidden", wrapperClassName)}>
      <Image
        {...props}
        alt={alt}
        className={cn(
          "opacity-0 transition-opacity duration-[var(--duration-normal)] motion-reduce:transition-none",
          loaded && "opacity-100",
          className,
        )}
        onLoad={(event) => {
          setLoaded(true);
          onLoad?.(event);
        }}
      />
    </div>
  );
}
