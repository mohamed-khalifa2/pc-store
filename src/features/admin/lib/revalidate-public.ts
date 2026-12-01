import { updateTag } from "next/cache";

import { CACHE_TAGS } from "@/lib/constants";

export type PublicCacheTag = (typeof CACHE_TAGS)[keyof typeof CACHE_TAGS];

export function revalidatePublic(tags: readonly PublicCacheTag[]): void {
  for (const tag of tags) {
    updateTag(tag);
  }
}

export function refreshAdminTag(tag: PublicCacheTag): void {
  updateTag(tag);
}

export function refreshAndRevalidate(tag: PublicCacheTag, publicTags: readonly PublicCacheTag[]) {
  updateTag(tag);
  for (const publicTag of publicTags) {
    if (publicTag !== tag) updateTag(publicTag);
  }
}
