# Artwork and fallbacks

The store ships with an empty catalog. Categories, products, banners, bundles, and hero
artwork are created through the admin dashboard, and uploaded images live in Supabase
Storage. No demo category, product, or banner artwork is bundled with the app.

## Shipped fallbacks

| Area       | Path                                       | Notes                                                          |
| ---------- | ------------------------------------------ | -------------------------------------------------------------- |
| Products   | `public/images/products/generic.svg`       | Used when a product has no uploaded image.                     |
| Categories | `public/images/categories/placeholder.svg` | Used when a category has no uploaded image.                    |
| Hero       | none                                       | `home.hero.image` renders only after an admin uploads artwork. |
| Banners    | none                                       | Banners render only from active rows with an uploaded image.   |

## Where images live

- Hero artwork: `site-assets` bucket under the `hero/` prefix.
- Category images: `site-assets` bucket under the `categories/` prefix.
- Product images: `product-images` bucket.
- Banner images: `banners` bucket.

Forms store bucket-relative paths in Postgres. `resolveAssetUrl()` converts them to public
Supabase URLs; local fallback paths are returned only when a stored value is missing.

## Replacement rules

1. Upload catalog and campaign images through the admin dashboard so they are stored in
   Supabase. Do not add demo catalog art to `public/`.
2. Keep transparent backgrounds for category component art. Category cards and detail
   heroes use `object-contain`, so the whole component stays visible.
3. The product fallback and category fallback are neutral SVGs. Replace them only if the
   fallback design changes; they are not part of the catalog.
4. Upload hero artwork in **Admin → Content**. An empty `home.hero.image` hides the hero
   image and the copy takes the full width.
5. Record any new licensed source, author, and license here before shipping an asset that
   is bundled in the repository.
