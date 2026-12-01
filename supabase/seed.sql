-- Baseline content only. Categories, products, banners, and bundles are created
-- from the admin dashboard so the storefront starts with an empty catalog.
insert into public.site_content (key, value, is_published, published_at)
values
  ('site.name', $json$"PHANTOM"$json$::jsonb, true, now()),
  ('site.description', $json$"High-performance PC parts, prebuilts, and upgrades."$json$::jsonb, true, now()),
  ('contact.email', $json$"sales@example.com"$json$::jsonb, true, now()),
  ('contact.phone', $json$"+20 100 000 0000"$json$::jsonb, true, now()),
  ('shipping.note', $json$"Free Cairo delivery on orders above 10,000 EGP."$json$::jsonb, true, now()),
  ('seo.home_title', $json$"PHANTOM — Builds that refuse to compromise"$json$::jsonb, true, now())
on conflict (key) do update
set value = excluded.value,
    is_published = excluded.is_published,
    published_at = excluded.published_at;

insert into public.home_sections (
  key, kind, title, subtitle, body, config, sort_order, is_published, published_at
)
values
  ('home.hero', 'hero', 'Built for the next level', 'Parts, prebuilts, and expert support.', $json${}$json$::jsonb, $json${}$json$::jsonb, 10, true, now()),
  ('home.marquee', 'marquee', 'Trusted by builders', null, $json${}$json$::jsonb, $json${"items":["AMD","NVIDIA","ASUS","MSI","CORSAIR","SAMSUNG"]}$json$::jsonb, 20, true, now()),
  ('home.banners', 'banners', 'Latest drops', 'Campaigns and launches.', $json${}$json$::jsonb, $json${"limit":3,"variants":["full","split","strip"]}$json$::jsonb, 30, true, now()),
  ('home.categories', 'featured_categories', 'Shop by category', 'Find the right upgrade fast.', $json${}$json$::jsonb, $json${"limit":6}$json$::jsonb, 40, true, now()),
  ('home.featured', 'featured_products', 'Featured builds', 'Hand-picked components for serious builders.', $json${}$json$::jsonb, $json${"limit":4}$json$::jsonb, 50, true, now()),
  ('home.bundles', 'bundles', 'Ready-made bundles', 'Matched components that land well together, with the bundle saving already applied.', $json${}$json$::jsonb, $json${}$json$::jsonb, 55, true, now()),
  ('home.build_cta', 'build_cta', 'Build with confidence', 'Pick compatible parts without the guesswork.', $json${}$json$::jsonb, $json${"label":"Start a build","href":"/products"}$json$::jsonb, 60, true, now()),
  ('home.promise', 'why_us', 'Why PHANTOM', 'Built by builders, backed by real support.', $json${"points":["Verified parts","Fast delivery","Upgrade advice","Builder-tested picks"]}$json$::jsonb, $json${}$json$::jsonb, 70, true, now()),
  ('home.newsletter', 'newsletter', 'Stay in the loop', 'Drops, deals, and build guides. No noise.', $json${}$json$::jsonb, $json${}$json$::jsonb, 80, true, now()),
  ('home.footer_cta', 'footer_cta', 'Ready to upgrade?', 'The next build starts here.', $json${}$json$::jsonb, $json${"label":"Shop all parts","href":"/products"}$json$::jsonb, 90, true, now())
on conflict (key) do update
set kind = excluded.kind,
    title = excluded.title,
    subtitle = excluded.subtitle,
    body = excluded.body,
    config = excluded.config,
    sort_order = excluded.sort_order,
    is_published = excluded.is_published,
    published_at = excluded.published_at;
