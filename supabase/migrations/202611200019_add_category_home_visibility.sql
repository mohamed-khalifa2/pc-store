-- Categories can be featured on the storefront home page independently of
-- general visibility. Existing categories default to visible on the home page
-- so current storefront behavior is preserved.
alter table public.categories
add column if not exists show_on_home boolean not null default true;

create index if not exists categories_show_on_home_idx on public.categories (show_on_home);
