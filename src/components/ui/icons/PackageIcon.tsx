import type { SVGProps } from "react";

import { cn } from "@/lib/utils/cn";

type PackageIconProps = SVGProps<SVGSVGElement>;

export function PackageIcon({ className, ...props }: PackageIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("size-5", className)}
      {...props}
    >
      <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
      <path d="m4.3 7.7 7.7 4.4 7.7-4.4" />
      <path d="M12 12.1V21" />
      <path d="m8 5.3 8 4.5" />
    </svg>
  );
}
