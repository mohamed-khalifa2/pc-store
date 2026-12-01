import { z } from "zod";

export const CATEGORY_IMAGE_PREFIX = "categories";

export const CATEGORY_FORM_FIELDS = {
  id: "id",
  name: "name",
  slug: "slug",
  description: "description",
  parentId: "parentId",
  imagePath: "imagePath",
  isPublished: "isPublished",
  showOnHome: "showOnHome",
} as const;

const optionalIdSchema = z.union([z.literal(""), z.uuid()]).transform((value) => value || null);

const imagePathSchema = z
  .string()
  .trim()
  .max(500, "Image path is too long.")
  .refine(
    (value) => value === "" || (!/^https?:\/\//i.test(value) && !value.includes("..")),
    "Invalid image path.",
  )
  .transform((value) => value || null);

/**
 * Builds a URL-safe slug from a category name. Keeps only alphanumerics,
 * collapses everything else into single hyphens, and trims leading/trailing
 * hyphens. Returns an empty string when the name has no usable characters.
 */
export function slugifyCategoryName(name: string): string {
  return name
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120);
}

const slugSchema = z
  .string()
  .trim()
  .min(1, "Slug is required.")
  .max(120, "Slug is too long.")
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers, and hyphens.");

export const categoryUpsertSchema = z
  .object({
    id: optionalIdSchema,
    name: z.string().trim().min(1, "Name is required.").max(120, "Name is too long."),
    slug: z.union([z.literal(""), slugSchema]).optional(),
    description: z
      .string()
      .trim()
      .max(2000, "Description is too long.")
      .transform((value) => value || null),
    parentId: optionalIdSchema,
    imagePath: imagePathSchema,
    isPublished: z.boolean(),
    showOnHome: z.boolean(),
  })
  .refine((value) => !value.id || value.parentId !== value.id, {
    path: [CATEGORY_FORM_FIELDS.parentId],
    message: "A category cannot be its own parent.",
  })
  .transform((value) => ({
    ...value,
    slug: value.slug && value.slug.length > 0 ? value.slug : slugifyCategoryName(value.name),
  }));

export const categoryDeleteSchema = z.object({
  id: z.uuid(),
});

export const adminCategoryRowSchema = z.object({
  id: z.uuid(),
  name: z.string().min(1),
  slug: z.string().min(1),
  description: z.string().nullable(),
  image_path: z.string().nullable(),
  parent_id: z.uuid().nullable(),
  sort_order: z.number().int(),
  is_published: z.boolean(),
  show_on_home: z.boolean(),
  published_at: z.string().nullable(),
});
