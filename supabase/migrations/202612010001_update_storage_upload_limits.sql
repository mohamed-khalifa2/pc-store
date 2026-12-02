insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('product-images', 'product-images', true, 3145728, array[
    'image/jpeg', 'image/jpg', 'image/png', 'image/webp'
  ]),
  ('banners', 'banners', true, 3145728, array[
    'image/jpeg', 'image/jpg', 'image/png', 'image/webp'
  ]),
  ('site-assets', 'site-assets', true, 3145728, array[
    'image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/svg+xml'
  ])
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;
