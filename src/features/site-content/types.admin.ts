import type { SiteContentValue } from "@/features/site-content/types";

export type AdminSiteContentEntry = {
  id: string;
  key: string;
  value: SiteContentValue;
  isPublished: boolean;
  publishedAt: string | null;
};
