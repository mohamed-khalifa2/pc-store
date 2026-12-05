# Technical decisions — Phases 1, 2, 3, and 4

## Category administration

- Category slugs are generated on the server from the sanitized category name. The admin form does not accept a separate slug value.
- `sort_order` and `published_at` remain internal database fields and are not editable in the category form. Categories are ordered by `sort_order`, and newly created categories are appended after the current maximum.
- The category table exposes independent **Visible** and **Home page visible** toggles. Home-page category queries require both publication and `show_on_home = true`, then sort by `sort_order`.
- Image uploads normalize common MIME aliases (including `image/jpg`, `image/pjpeg`, `image/x-png`, and `image/svg`) before destination allow-list validation.

## Scope

Phase 1 established the foundation only: tooling, folder structure, design tokens, UI/layout primitives, base layout, placeholder home page, and validation commands.

Phase 2 added the Supabase backend foundation: local config, migrations, RLS, storage buckets and policies, generated database types, seed data, browser/server/admin clients, proxy-based session refresh and admin route protection, and a first-admin bootstrap script.

Phase 3 added the auth experience: email/password forms backed by Server Actions, Zod validation with friendly messages, identity helpers built on `getClaims()`, a three-layer admin guard, and a customer account placeholder for orders.

Phase 4 adds the data-driven home page: tagged Supabase reads with typed defaults, a GSAP/Lenis scroll hero, parallax banner variants, all supporting home sections, section ordering from `home_sections`, and SEO metadata/JSON-LD.

## Confirmed versions (2026-11-20)

| Area               | Package / version                                                                          |
| ------------------ | ------------------------------------------------------------------------------------------ |
| Package manager    | pnpm 12.21.0                                                                               |
| Framework          | next 16.4.6                                                                                |
| UI                 | react 19.3.1, react-dom 19.3.1                                                             |
| Styling            | tailwindcss 4.3.5, @tailwindcss/turbopack 4.3.5                                            |
| Lint               | eslint 9.39.5, eslint-config-next 16.4.6, typescript-eslint 8.73.0                         |
| Format             | prettier 3.10.1, prettier-plugin-tailwindcss 0.8.1                                         |
| TypeScript         | typescript7@npm:typescript@7.0.2 (CLI), typescript@npm:@typescript/typescript6@6.0.2 (API) |
| Supabase           | @supabase/supabase-js 2.119.2, @supabase/ssr 0.12.7, CLI 3.2.0                             |
| Validation / forms | zod 4.6.7, react-hook-form 7.92.0                                                          |
| Animation          | gsap 3.15.1, lenis 1.3.27                                                                  |
| Types              | @types/node 20.19.43, @types/react ^19, @types/react-dom ^19                               |

## Framework conventions confirmed

- **Next.js 16**: `middleware.ts` is deprecated/renamed to `proxy.ts`. When added in Phase 2+, place it at the project root or inside `src` at the same level as `app`, export a function named `proxy`, and expect the Node.js runtime by default. Edge runtime is not supported in proxy.
- **Next.js 16**: `next lint` is removed and `next build` no longer lints. Use `pnpm lint` (`eslint .`).
- **Next.js 16**: request APIs are async: `cookies()`, `headers()`, `draftMode()`, `params`, and `searchParams`.
- **Next.js 16 caching**: `revalidateTag(tag, profile)` requires the second argument. `updateTag` is Server Actions-only for read-your-writes.
- **Turbopack** is the default bundler. The official `create-next-app` Tailwind CSS loader rule was retained in `next.config.ts`.
- `create-next-app` was run with `--ts --tailwind --eslint --app --src-dir --use-pnpm --import-alias @/* --agents-md` behavior, plus `--cache-components`. The generated `cacheComponents: true` and `partialPrefetching: true` settings were kept for now and should be revisited when dynamic data is introduced.

## Supabase conventions confirmed

- Current API key naming uses **publishable** keys (`sb_publishable_...`) and **secret** keys (`sb_secret_...`), not the older anon/service-role naming in new code.
- `@supabase/ssr` examples use `SUPABASE_PUBLISHABLE_KEY`; this project prefixes the public value as `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` because the browser client will need it, while `SUPABASE_SECRET_KEY` remains server-only and never prefixed with `NEXT_PUBLIC_`.
- The current recommended server-side identity check is `getClaims()`. Do not trust `getSession()` or unverified session metadata for authorization in proxy, Server Actions, or RLS-adjacent code.
- The admin role is stored only in the Auth user's `app_metadata.role`; it is never a column in `public.profiles`.
- SQL helper `public.is_admin()` reads `auth.jwt() -> 'app_metadata' ->> 'role'` and is used by every admin write policy. The helper is `security definer` with `search_path = ''` and schema-qualified references.
- Client roles get explicit grants: `anon` and `authenticated` receive SELECT on exposed tables; `authenticated` also receives INSERT/UPDATE/DELETE so admins can write with the publishable key under RLS; `anon` has no write grants. `service_role` keeps full access and bypasses RLS.
- Public catalog/content reads are filtered by `is_published`/`is_active` plus publication and campaign time windows in the SELECT policies, not only in application queries.
- Storage buckets are declared in both `supabase/config.toml` and the storage migration with the same public flag, size limit, and MIME allow-list. `storage.objects` has public SELECT policies and admin-only write policies.
- `src/proxy.ts` exports `proxy` and delegates to `src/lib/supabase/proxy-session.ts`. It refreshes the session via `getClaims()` and redirects non-admins away from `/admin`.
- `src/lib/supabase/admin.ts` is guarded by `import "server-only"` and uses `SUPABASE_SECRET_KEY`; browser and proxy clients use only the publishable key.
- `pnpm db:types` runs `supabase gen types typescript --local --schema public` and formats the generated file. Generated types live in `src/lib/supabase/types.ts` and are excluded from ESLint's line limit.

## Styling / design decisions

- **Tailwind CSS v4** uses CSS-first theme tokens in `@theme`; there is no `tailwind.config.ts`. All colors, fonts, spacing, container width, radius, easing, and duration tokens live in `src/app/globals.css`.
- No hardcoded hex values in components. The only hex values are the design tokens in `globals.css`.
- Dark theme only via `color-scheme: dark`, black base, surface greys, electric green accent, and a darker green for hover/borders.
- Global focus-visible ring and reduced-motion overrides are defined in the base layer.
- `next/font` provides Geist and Geist Mono via CSS variables consumed by the Tailwind theme.

## Toolchain decisions and exceptions

- ESLint 10.15.0 is the newest stable ESLint, but `eslint-config-next@16.4.6` plugins declare peer ranges ending at ESLint 9. ESLint **9.39.5** is pinned so `pnpm peers check` is clean and linting is reliable.
- TypeScript 7.0.2 is current stable, but `typescript-eslint@8.73.0` requires the TypeScript 6 API. Following the official TypeScript 7 migration guidance, the project uses:
  - `typescript7` alias for the TS 7 CLI (`pnpm exec tsc --version` reports 7.0.2).
  - `typescript` alias for `@typescript/typescript6@6.0.2`, which satisfies typescript-eslint's programmatic API peer.
- `lib/env.ts` validates with Zod through `getEnv()` on first use and caches the result. Site URL validation is separate via `getSiteUrl()` so metadata generation and builds do not require Supabase secrets to be present. This keeps local builds portable while still validating every environment value before use.
- ESLint enforces `@typescript-eslint/no-explicit-any`, `@typescript-eslint/no-unused-vars`, `no-unused-vars: off`, `max-lines: 150` (blank/comment lines skipped), and `eqeqeq`.
- Prettier uses `prettier-plugin-tailwindcss` with ESM-safe JSON configuration.

## Documentation verification notes

Official docs were checked before implementation. Direct fetches to `supabase.com` and `tailwindcss.com` failed with transport/DNS errors in this environment, so the same official documentation was retrieved through the `r.jina.ai` read proxy. Package metadata was confirmed from the npm registry and package READMEs on unpkg.

- Next.js docs: local `node_modules/next/dist/docs/` plus official Next.js documentation.
- Supabase SSR guide: `https://supabase.com/docs/guides/auth/server-side/creating-a-client?framework=nextjs`.
- Supabase API keys: `https://supabase.com/docs/guides/getting-started/api-keys`.
- Tailwind theme: `https://tailwindcss.com/docs/theme`.
- TypeScript side-by-side guidance: `https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/#running-side-by-side-with-typescript-6.0`.
- create-next-app CLI options: `pnpm create next-app@latest --help`.

## Phase 2 verification

- `pnpm lint`, `pnpm typecheck`, `pnpm format:check`, and `pnpm build` are the repository gates.
- Docker, Podman, and WSL are not available in this environment, so the full `pnpm db:start` Supabase stack could not be started here.
- To avoid leaving the database work unverified, migrations and `seed.sql` were applied to a clean temporary embedded PostgreSQL instance with Supabase-compatible roles, `auth` helpers, and `storage` tables. Anon SELECT returned only published rows (19 products, 9 categories, 2 active banners), anon INSERT was rejected with `42501`, and an authenticated user with `app_metadata.role = 'admin'` could insert.
- `src/lib/supabase/types.ts` was generated with Supabase CLI 3.2.0 from that seeded schema and then formatted with Prettier. Running `pnpm db:types` against a full local stack will regenerate the same public-schema shape.
- A fresh full-stack check is still required once Docker is available: `pnpm db:start && pnpm db:reset && pnpm db:types`.

## Phase 3 decisions

- Forms use Server Actions with React 19 `useActionState`; the pending state comes from `useFormStatus()` in the smallest client leaf (`SubmitButton`). No React Hook Form is needed for these two simple forms.
- Every auth action validates raw `FormData` with Zod on the server. Zod issues are converted to per-field messages with `z.flattenError()`; provider errors are converted with a code/message rule table in `features/auth/lib/messages.ts`.
- `getVerifiedClaims()` in `features/auth/lib/claims.ts` is the single server-side identity helper. It uses `supabase.auth.getClaims()` and returns a narrow DTO rather than exposing raw JWT claims.
- Admin protection has three independent layers: the proxy redirect, `requireAdmin()` in every admin layout/page, and the Phase 2 RLS policies. `requireUser()` uses the same helper for customer account pages.
- With `cacheComponents: true`, session readers live behind `<Suspense>` boundaries. The admin layout wraps its guard and shell in one boundary so non-admins never receive admin UI while the check is pending.
- The `next` redirect target is validated by `safeNextPath()` before being written to the login form or followed by the login action. Protocol-relative URLs, backslashes, and control characters are rejected.
- `AUTH_MESSAGES`, `AUTH_COPY`, and `NEXT_PARAM` centralize display copy and the redirect query key. A `--color-danger` token was added for form errors; no hex values appear in components.
- Login honors the `next` query parameter added by the proxy, so an anonymous `/admin` request returns to the requested admin page after sign-in.

## Phase 3 verification

- `pnpm check` and `pnpm build` pass. `/admin`, `/login`, and `/orders` are Partial Prerender routes; `/signup` is static.
- A dev-server smoke test with placeholder env values confirmed anonymous `GET /admin` returns `307` with `location: /login?next=%2Fadmin`, and anonymous `GET /orders` streams a redirect to `/login` from `requireUser()`.
- See `docs/MANUAL-TESTS.md` for the full role/redirect checklist and form flows.
- Authenticated admin/customer verification against a running Supabase stack is still manual because Docker is unavailable here.

## Phase 4 decisions

- Public Supabase reads use a dedicated `createPublicClient()` without cookies so they can run inside `use cache`. Cached functions call `cacheTag()` and `cacheLife("hours")`; cookies/headers remain outside cached scopes.
- Every external `jsonb`/row value is parsed with Zod and merged with a typed default. Empty tables, invalid rows, network failures, and missing env values render the typed defaults instead of throwing.
- Banner publication is governed by RLS (`is_active`, `published_at`, `starts_at`, `ends_at`); the schema has no `is_published` column, so the query filters only on `is_active` and lets RLS enforce the time window.
- `home_sections` was expanded with a forward-only migration. Legacy kinds are accepted in the database and normalized in `features/home/lib/normalize-section.ts`, so existing seed data cannot break the page.
- Banner variants are presentation config, not a database column. `features/home/queries/get-home-page-data.ts` applies section `config.variants` by index to the active banners.
- `next/dynamic` with `ssr: false` lives in `ScrollHeroLoader.tsx`, a small Client Component. The server page remains composition-only; `HeroStatic` is the loading fallback and the reduced-motion render.
- `next/image` uses `preload` only on the first hero part. `priority` is deprecated in this Next.js version and was not used.
- The hero is `240vh` on mobile and `400vh` on desktop. Mobile filters out non-essential parts; reduced motion renders the assembled static case and skips GSAP/Lenis entirely.
- GSAP timelines animate only transform/opacity. `will-change-transform` toggles only while a trigger is active; `ScrollTrigger` and Lenis are destroyed/reverted on unmount. Lenis is synced with `ScrollTrigger.update()` and `gsap.ticker`, with lag smoothing disabled while active.
- `usePrefersReducedMotion()` uses `useSyncExternalStore`; it returns `false` during SSR and reads the real media query on the client without an effect-driven setState render.
- Remote storage paths are resolved to public Supabase object URLs; remote image URLs are rendered with `unoptimized` and local paths use `next/image` optimization. All hrefs from content pass through `safeHref()`.
- Newsletter signup is intentionally local-only for Phase 4: it acknowledges submission without persisting data. Wiring it to a Server Action and Zod schema is a later phase decision.
- SEO metadata and Organization/WebSite JSON-LD come from `site_content` with typed fallbacks; JSON-LD is escaped by replacing `<` before injection.

## Phase 4 verification

- `pnpm check` and `pnpm build` pass. `/` is a static route with `1h` revalidate and `1d` expire from the cached public queries.
- A browser smoke test confirmed the home page renders every ordered section from fallback/default data, the dynamic hero loads, and there are no console errors.
- Automated scripted scrolling did not drive Lenis in the browser harness, so the scrubbed copy/part transitions were verified by code review rather than a scripted 60fps measurement.
- Lighthouse on the local page reports accessibility `1`, SEO `1`, and no listed failures after fixing the inverted CTA heading contrast and the cart link accessible-name mismatch.
- Lighthouse mobile performance and 60fps on a mid-range laptop remain unmeasured in this environment; no device emulation or representative hardware is available here.

## Open items for later phases

- Add admin forms/actions that use `createAdminClient()` or verified admin claims for trusted mutations, including revalidating `CACHE_TAGS`.
- Add the first real admin user with `pnpm admin:bootstrap` after `pnpm db:start`.
- Replace the hero PNG collage and category component PNGs with final customer-approved art when it arrives. Sources, authors, and licenses for the current assets are documented in `docs/PLACEHOLDER-ART.md`.
- Connect the newsletter form to a validated Server Action when the subscription data model exists.
- Measure Lighthouse mobile performance and scroll smoothness on representative hardware, then tune if either target is missed.
- Re-run the full local Supabase stack verification when a container runtime is available.

## Phase 5 decisions

- Versions and conventions are unchanged from the confirmed table above (Next.js 16.4.6, React 19.3.1, Supabase JS 2.119.2 / SSR 0.12.7, Zod 4.6.7, Tailwind 4.3.5). Phase 5 re-read the bundled Next.js 16 guides for Server Actions/forms, Route Handlers, and revalidation before implementing.
- Server-side identity still uses `getClaims()` through `requireUser()`; checkout and order pages redirect anonymous users to `/login`. Order queries use the cookie client so RLS limits rows to the owner or an admin.
- `placeOrder` is a Server Action using React 19 `useActionState`. Raw `FormData` is parsed with Zod, cart JSON is re-parsed with the cart schema, and prices/stock are re-read with the uncached `getProductsByIds()` query. Client prices are never accepted.
- Totals are computed in integer piasters from server prices; the RPC independently derives line prices from `public.products` and returns the authoritative total. Out-of-stock, unknown, and duplicate lines are rejected before the RPC call.
- Invalidation follows the Next.js 16 rules: `revalidateTag(CACHE_TAGS.products, "max")` for catalog data and `updateTag(CACHE_TAGS.orders)` for read-your-own-writes in a Server Action.
- **Local RPC type caveat:** generated Supabase types cannot be regenerated without a container runtime here. The checkout RPC call uses a narrow local structural contract in `features/checkout/lib/place-order-rpc.ts`, validated with Zod. Rerun `pnpm db:types` when Docker is available and replace that contract with the generated `Functions.place_order` type.
- The PayMob adapter is an explicit stub: it reads `PAYMOB_API_KEY`, `PAYMOB_SECRET_KEY`, and `PAYMOB_INTEGRATION_ID` only through `getEnv()` on the server, reports itself unavailable, and throws a TODO error if invoked. COD is the only enabled provider and never redirects.
- The PayMob webhook is a `POST`-only Route Handler. It verifies a raw-body HMAC-SHA256 signature from `x-paymob-signature` with Web Crypto and a constant-time comparison before Zod validation; reconciliation is left as a documented TODO.
- Order routes are `noindex, nofollow` and wrap session readers in `<Suspense>` because Cache Components is enabled. After a successful order, the client clears the cart before navigating to the confirmation page.
- **Integration assumption:** checkout reads cart lines through `features/checkout/hooks/use-checkout-cart.ts`, which expects `useCartStore` from `features/cart/store/cart-store` to expose an `items` array and `useCartHydrated()` to report localStorage hydration. If the cart track names those exports differently, only this one adapter file needs changing. The cart summary comes from a checkout-only Server Action rather than `features/cart/actions/get-cart-details.ts` so this phase does not edit cart files and can surface stock/duplicate errors before placing an order.
- All server Supabase clients use a shared fetch wrapper with a 5-second timeout (`SUPABASE_REQUEST_TIMEOUT_MS`). Public reads fall back to typed local defaults when the remote database is unreachable, so pages stream instead of hanging. Checkout still sends only product IDs and quantities; prices are re-read from the server and the RPC remains the authoritative source. Cart hydration uses `useSyncExternalStore` rather than an effect-driven `setState`.
- **Integration fixes:** the category fallback now includes `parentId` and `sortOrder` so detail queries satisfy `CategoryDetailData`; `ShippingFields` imports `CheckoutFieldErrors` from its owning module; `CheckoutSummary` tracks the resolved cart key instead of setting state synchronously in an effect; URL `page` values are coerced with Zod.

## Phase 5 verification

- `pnpm check` and `pnpm build` pass after all integration fixes.
- Focused production-browser smoke test on `http://localhost:3002`: the catalog rendered from streamed Suspense content; URL filters (`category=cpus&q=ryzen&sort=price-asc&inStock=on&min=10000&max=20000&page=1`) reduced the list to one product; an impossible search rendered the true empty state; product detail showed price, stock, specs table, and JSON-LD; add-to-cart opened the drawer with a server-priced line; `localStorage` contained only `{ productId, quantity }`; the cart page showed the same line and subtotal; anonymous checkout redirected to `/login?next=/checkout`; an invalid product slug rendered the not-found state.
- The PayMob webhook returned `401` for a bad signature and `405` for `GET`, as designed.
- **Still blocked:** the configured remote Supabase project responds, but `public.products` is absent from its schema cache and public signup is rate-limited. With no migrated local stack (Docker/Podman/WSL unavailable), the authenticated COD order path, `/orders` list, stock decrement, atomic rollback, generated `Functions.place_order` types, and `pnpm db:reset` could not be verified end to end. Run `pnpm db:start && pnpm db:reset && pnpm db:types` where a container runtime is available, then repeat the checkout/orders smoke test before closing this phase.

## Phase 6 verified conventions (2026-11-20)

- Repo versions were re-confirmed against the npm registry and the existing Phase 1 table: Next.js `16.4.6`, Supabase JS `2.119.2`, React `19.3.1`, Tailwind CSS `4.3.5`, Zod `4.6.7`. No package upgrade is required for this phase.
- Next.js 16 bundled guides were re-read before implementation:
  - Server Actions are public POST endpoints, so every admin action calls `requireAdmin()` before parsing input and never trusts row contents supplied by the client.
  - `revalidateTag(tag, "max")` remains the recommended stale-while-revalidate form; admin pages use `updateTag()` where read-your-own-writes are required and `revalidateTag()` for public content.
  - Server Actions have a default 1 MB body limit. Multi-image uploads require a deliberate `serverActions.bodySizeLimit` increase in `next.config.ts`; Storage bucket limits remain the authoritative per-file constraint.
  - `export const metadata = { robots: { index: false, follow: false } }` is the supported way to mark the admin route tree `noindex`.
  - `middleware.ts` remains renamed to `proxy.ts` in Next.js 16; the existing `src/proxy.ts` is retained.
- Supabase Storage docs were re-read: `.upload(path, body, { upsert: false, contentType })` stores at a path, `.remove([path])` deletes by path, and `.getPublicUrl(path)` derives a URL from a stored path. Admin code stores only bucket-relative paths in Postgres and treats replace/delete as two-step upload-then-write operations with cleanup on failure.
- Official references checked: bundled `node_modules/next/dist/docs/01-app/{02-guides/server-actions.md,02-guides/forms.md,02-guides/data-security.md,02-guides/authentication.md,03-api-reference/04-functions/revalidateTag.md,03-api-reference/04-functions/generate-metadata.md}`, Supabase Storage `upload`/`remove`/`getPublicUrl`, Supabase SSR/API-key guides, Tailwind theme docs, and npm registry `latest` metadata.

## Phase 6 implementation decisions

- Admin mutations use the checkout-style `{ ok, error, fieldErrors, data? }` contract from `features/admin/lib/action-result`. `error` intentionally carries the user-facing success or failure message so one toast component can render both cases.
- `requireAdmin()` is always the first statement in an admin Server Action, before parsing or coercing any client input. Admin reads use `createAdminClient()` only after the layout/page guard, never the public cached client.
- `revalidatePublic()` calls `revalidateTag(tag, "max")` for cached storefront reads. `refreshAdminTag()` uses `updateTag()` for admin read-your-own-writes; `refreshAndRevalidate()` composes both.
- ImageUploader uploads files through a dedicated guarded Server Action before the parent form submits. Forms persist only bucket-relative storage paths; replace/delete actions remove stale objects with `.remove([...paths])` after the database write succeeds.
- `next.config.ts` sets `experimental.serverActions.bodySizeLimit` to `12mb` for multi-image forms. Per-file MIME and 5 MB checks remain in `features/admin/lib/storage.ts` and Storage bucket policies.
- Banners gained optional `mobile_image_path` and a `placement` enum via a forward-only migration: `202611200016_add_banner_admin_fields.sql`. Public banners are filtered by placement as well as RLS publication rules, and `Banner` now carries a separate `mobileImageUrl`.
- Hero and scroll-step copy is editable through new `site_content` keys. `getHeroSteps()` overlays those values on the static step config so the existing GSAP timeline and reduced-motion fallback do not branch on admin state.
- New admin screens are `noindex, nofollow` through the existing admin layout metadata. All admin routes stay behind the proxy, `requireAdmin()`, and RLS/admin-client boundaries.
- Storage validation is bucket-aware: product/banner uploads allow WebP, AVIF, JPEG, and PNG up to 5 MB; site-asset uploads additionally allow SVG up to 2 MB. The same limits are enforced in the uploader UI, the Server Action, and Storage policies.
- Overview “today” metrics use a UTC day boundary. `datetime-local` admin inputs are converted to ISO strings on submit and back to local input values when editing.
- New home sections start at `sort_order = 1000` and are repositioned with the shared sortable list. Section `body` JSON is intentionally not exposed in the form; only validated `config` fields are edited.
- Order status is the only mutable order field. Invoice printing uses Tailwind `print:` utilities and a fixed white overlay because the print route inherits the shared admin shell.
- Next.js 16 removed `export const dynamic = "force-dynamic"` when `cacheComponents` is enabled. Admin routes rely on the session read in the guarded layout under `<Suspense>`; no admin data is prerendered into the static shell. The proxy also sets `private, no-store` response headers for `/admin` requests and redirects.

## Phase 6 verification

- `pnpm check` and `pnpm build` pass after integrating all seven screens.
- Build route table shows every `/admin/*` route as Partial Prerender with dynamic server-streamed content; no admin route has a public revalidate/expire window.
- Static audit confirmed all 14 admin Server Action exports call `requireAdmin()` before parsing client input, and every `createAdminClient()` admin query also calls `requireAdmin()`.
- Admin route tree inherits `robots: { index: false, follow: false }` from `src/app/admin/layout.tsx`; product pages repeat it explicitly.
- `src/lib/supabase/types.ts` was synced locally with the banner migration columns (`mobile_image_path`, `placement`) because no container runtime is available to regenerate types. `Functions.place_order` remains a Phase 5 local contract.
- **Still blocked:** as in Phase 5, no migrated local Supabase stack and no usable remote schema are available here, so DB-backed smoke tests for all seven screens, storage replace/delete, cache revalidation, and crafted non-admin action requests remain manual. Run `pnpm db:start && pnpm db:reset && pnpm db:types`, then repeat those checks before considering the phase fully accepted.

## Phase 7 verified conventions (2026-11-21)

- Confirmed current stable package versions from npm metadata: `three@0.187.0`, `@react-three/fiber@9.8.2`, `meshoptimizer@1.3.0`, `@types/three@0.187.0`, and `@gltf-transform/cli@4.5.1`. React 19.3.1, Next.js 16.4.6, Tailwind 4.3.5, and Zod 4.6.7 remain unchanged.
- Official references re-read for this phase: R3F hooks and performance/pitfalls docs, glTF Transform CLI docs for `optimize`, `resize`, `webp`, and `meshopt`, and the bundled Next.js 16 lazy-loading guide. `@react-three/drei` was deliberately not added; only the smallest required loader/runtime pieces are used.
- The existing `next/dynamic` boundary around `ScrollHero` remains the lazy boundary for all R3F/Three code. GLBs are loaded only after that chunk mounts and WebGL support is confirmed; the SVG `HeroStatic` hero stays as the loading, reduced-motion, and no-WebGL fallback.

## Phase 7 implementation decisions

- Original GLBs under `public/images/hero/parts/` are untouched. `pnpm models:optimize` runs `scripts/optimize-hero-models.mjs`, which writes reproducible optimized copies to `public/models/` with Meshopt geometry, WebP textures, capped texture sizes, and per-part simplification ratios. Total payload dropped from about 99 MB to about 8.4 MB (case 810 KB, CPU 1.67 MB, GPU 317 KB, motherboard 6.11 MB, RAM 440 KB, SSD 36 KB).
- `EXT_meshopt_compression` is decoded with `MeshoptDecoder` from `meshoptimizer/decoder`, configured once through the R3F `useLoader` extension callback. No Draco decoder or extra asset is fetched.
- Source models use incompatible units and orientations, so `lib/normalize-model.ts` centers each scene and fits it to a configured source-space size before a per-part base rotation. The case is rendered translucent so internal parts remain legible in the assembled state.
- Scroll progress is written from GSAP `ScrollTrigger.onUpdate`/`onRefresh` into a mutable `HeroRuntime` object; no React state is set in frame or event loops. Subscribers (the R3F renderer) are invalidated only when progress or clamped rotation actually changes.
- Explosion is a reversible scrub: progress 0 is assembled, progress 1 is exploded, and scrolling back returns the exact same transform set. Part positions and the whole-assembly rotation are mutated directly in `useFrame`.
- Drag and arrow keys rotate the entire assembly with clamped X/Y limits; there is no free drag, pan, or zoom. `touch-pan-y` preserves vertical touch scrolling. The stage is focusable and exposes the interaction to assistive technology.
- Rendering uses `frameloop="demand"` with DPR capped to `[1, 1.5]`. An IntersectionObserver and `visibilitychange` switch the frameloop to `never` when the hero is offscreen or the tab is hidden, and invalidate once when it resumes.
- `HeroCopy` and the original GSAP/Lenis integration are preserved; only the old SVG part-tween timeline was removed. Admin and Phase 6 files were left untouched.
- A DOM-level `<Suspense>` boundary wraps `<Canvas>` itself, with `HeroStage` as its fallback. A Suspense boundary only inside the R3F tree lets the nearest outer boundary hide the canvas while GLBs load; that unmounts the WebGL root and leaves it inactive after loading, producing a blank canvas after the SVG fallback disappears.

## Phase 7 verification

- `pnpm check` and `pnpm build` pass after adding the 3D hero, dependencies, optimization script, and generated GLBs.
- Production-browser smoke test on `http://localhost:3300`: all six optimized GLBs loaded with HTTP 200, the WebGL canvas mounted, and no console errors were reported.
- Pixel-signature comparison at scroll 0 → 800 → 0 returned the exact same assembled signature before and after the round trip, while the mid-scroll signature differed, confirming reversible scrubbed explosion.
- Repeated pointer drags converged to a stable signature after reaching the clamp, so the rotation limit holds. Keyboard arrow rotation and the focusable drag region are present.
- Final production smoke test on `http://localhost:3500` mounted one WebGL canvas and the focusable drag group with no console errors. Lighthouse reported accessibility `1`, best practices `1`, SEO `1`, and no listed failures.
- Local-run follow-up: after the SVG fallback disappeared, the canvas was blank because the R3F root was left inactive when its loader suspended past the canvas. Moving the Suspense boundary outside `<Canvas>` fixed it; a headless production capture now shows the assembled case in the hero region where the pre-fix capture was blank.
- Lighthouse mobile performance and a true 60fps measurement on representative hardware remain unmeasured in this environment, as in earlier phases.

## Phase 8 verified conventions (2026-11-22)

- Current stable versions were re-confirmed from the npm registry and match the installed versions: Next.js `16.4.6`, React `19.3.1`, Tailwind CSS `4.3.5`, `@supabase/ssr` `0.12.7`, `@supabase/supabase-js` `2.119.2`, GSAP `3.15.1`, Lenis `1.3.27`, and Zod `4.6.7`.
- Bundled Next.js 16 guides re-read: `node_modules/next/dist/docs/01-app/02-guides/lazy-loading.md` and `node_modules/next/dist/docs/01-app/03-api-reference/02-components/image.md`. `next/dynamic` with `ssr: false` must stay in a Client Component; `preload` is the current LCP image prop; `unoptimized` is appropriate for SVG.
- Official Next.js lazy-loading and GSAP ScrollTrigger docs were checked again. ScrollTrigger was configured with `scrub`, `invalidateOnRefresh`, and `context.revert()` cleanup; Lenis remains synced through the existing GSAP ticker.
- Supabase publishable/secret key naming, `getClaims()`-based server identity, and the `proxy.ts` convention are unchanged by this UI phase.

## Phase 8 implementation decisions

- The pinned 3D/GLB hero is replaced by a simpler SVG-first header: one large artwork placeholder, editable text, two CTAs, an icon strip, and subtle depth motion. This supersedes the Phase 4/7 hero decisions that described `HeroStatic`, `HeroStage`, R3F, and GLB models.
- The final artwork is intentionally a placeholder at `public/images/hero/hero-computer-placeholder.svg`; its path and intrinsic size live in `features/scroll-hero/config/hero-artwork.ts`. The user will supply the final SVG later.
- "Alive, not flat" is built from transform/opacity layers only: a CSS float animation on the artwork, a drifting glow layer, pointer-driven tilt through CSS custom properties, and a GSAP/ScrollTrigger scroll parallax. Reduced motion renders identical static markup with no GSAP, Lenis, tilt, or CSS keyframe motion.
- GSAP/ScrollTrigger is dynamically imported when the above-the-fold hero mounts; no `IntersectionObserver` gate is needed for this route. `SmoothScrollProvider` still lazy-loads Lenis and keeps `ScrollTrigger.update()` synced with its RAF.
- Admin-controlled hero copy still flows through `getHeroSteps()`; the new header uses the first step for badge/headline/body and the last step for the primary CTA.
- After a usage audit confirmed no remaining imports, all R3F/Three/GLB-only source files, `public/models/`, `public/images/hero/parts/`, `scripts/optimize-hero-models.mjs`, the `models:optimize` script, and the `three`, `@react-three/fiber`, `meshoptimizer`, `@types/three`, and `@gltf-transform/cli` dependencies were removed. GSAP and Lenis remain because the parallax and banners still use them.

## Phase 8 verification

- `pnpm check` and `pnpm build` pass after the final parallax-hook change and dependency cleanup. The route table is unchanged from earlier phases.
- Production browser smoke test on `http://localhost:3000`: the hero section mounts, the placeholder SVG loads with `naturalWidth === 900`, no WebGL canvas is created, and the browser console is empty.
- GSAP initialized the scrub timeline immediately: inline transforms are present on the artwork (`translate(0%, -6%)`), glow, and copy layers, and the CSS float animation resolves to `hero-float`.
- Synthetic pointer events confirmed the artwork writes `--hero-rotate-x: 1.50deg` / `--hero-rotate-y: 1.50deg` and resets both to `0deg` on leave.
- The initial HTML contains the hero artwork and icon strip with no `<canvas>`, confirming the static `HeroHeader` fallback renders before the dynamic client hero mounts.
- Lighthouse reported accessibility `1`, best practices `1`, and SEO `1` with no failures.
- Scripted scrolling could not be observed in the hidden browser harness: rAF-driven scroll updates were throttled and `browser.scroll`/async rAF evaluation timed out. ScrollTrigger applied its initial inline values without errors; a manual wheel scroll in a visible desktop browser is still recommended.
- Reduced-motion was not emulatable in the harness. The `usePrefersReducedMotion` gate, global `prefers-reduced-motion` overrides, and static `HeroHeader` fallback were verified by code and initial HTML; an OS-level reduced-motion check is still recommended.

## Phase 9 verified conventions (2026-11-23)

- npm registry still reports the pinned versions as current stable: Next.js `16.4.6`, React `19.3.1`, Tailwind CSS `4.3.5`, `@supabase/ssr` `0.12.7`, `@supabase/supabase-js` `2.119.2`, GSAP `3.15.1`, Lenis `1.3.27`, and Zod `4.6.7`.
- Bundled Next.js 16 guides still specify `proxy.ts` (not `middleware.ts`) at the same level as `app`; the existing `src/proxy.ts` remains correct.
- Supabase SSR docs still require `getClaims()` for server identity verification and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` for the browser client; API key docs still distinguish `sb_publishable_...` from server-only `sb_secret_...`.
- Tailwind CSS v4 docs confirm design tokens belong in `@theme`, with `--color-*`, `--spacing-*`, `--radius-*`, `--shadow-*`, `--ease-*`, and `--animate-*` mapping to utilities. No config file is needed.
- React docs confirm `useSyncExternalStore` for browser APIs; the existing reduced-motion, cart-hydration, and Lenis patterns remain appropriate.
- Lenis and GSAP are unchanged; this phase is UI-only and introduces no new animation dependency.

## Phase 9 implementation decisions

- No icon package was added. All new icons are dumb inline SVG components in `src/components/ui/icons/`, using `currentColor`, `aria-hidden`, and the existing `cn()` helper. This keeps the bundle small and matches the existing `HeroIcon` pattern.
- Cart, close, menu, filter, search, chevron, arrow, social, and quantity icons share one visual language. `QuantityStepper` is a shared dumb primitive so the cart drawer and product detail page do not duplicate plus/minus controls.
- Social URLs remain admin-editable `site_content` values. A single `SOCIAL_LINKS` config labels them, maps them to icons, and is reused by the footer and admin settings form; no external URLs were added to `ROUTES`.
- The cart chip replaces the redundant desktop "Cart" nav link. Mobile navigation keeps the same two primary routes and relies on the always-visible cart chip for cart access.
- Header height moved from `h-16` to `h-20`; the store shell no longer hardcodes a viewport-minus-header height because `flex-1` handles the remaining space more robustly.
- Drawer motion uses tokenized `fade-in` and `drawer-in` keyframes. Transform/opacity only; the global reduced-motion override covers them.
- Product catalog polish adds a dedicated header, filter subcomponents, search icon, card hover affordance, and previous/next pagination controls while keeping pages composition-only and all files under the 150-line limit.
- Lighthouse accessibility regressions found during this phase were fixed by using `surface-400` for small footer headings and removing the comma from the cart button's accessible name so it contains its visible "Cart 2" label.

## Phase 10 implementation decisions

- The hero is now full-first-screen using `min-h-[calc(100svh-5rem)]` on the outer wrapper, subtracting the sticky `h-20` header. `svh` avoids mobile browser-chrome layout jumps. The feature-icon strip stays inside the same full-screen wrapper.
- Artwork is ordered first below `lg` (`order-1 lg:order-2`) and copy second (`order-2 lg:order-1`). Desktop keeps copy on the left and art on the right. The parallax refs still point at the inner layers, so GSAP behavior is unchanged.
- The hero badge and accented `power` span were removed. The headline is now a single plain-text heading; `home.hero.badge` was deleted from the site-content allow-list, defaults, hero admin form, and seed body because it was already unused.
- `Why PHANTOM` points now receive an icon by index from `WHY_US_ICONS`. Four dumb inline SVG primitives were added under `src/components/ui/icons/`; no icon package was introduced.
- About and Terms & policies are intentionally static pages. Copy lives in `features/site-content/config/static-pages.ts` and is rendered by one shared `StaticPageView`; no migration or admin form was added because the user requested static content.
- Bundles are a config-driven catalog feature, not new database entities. `BUNDLE_DEFINITIONS` stores curated product slugs and discount percentages; `getBundles()` resolves real published products through the existing cached product query and recomputes totals server-side. This avoids duplicating generated Supabase types and needs no new RLS policies.
- Bundles get a public `/bundles` route plus a home section. The database change is limited to extending `home_sections_kind_check` with `bundles` through migration `202611200017_add_bundles_home_section.sql`; generated types are unchanged because `kind` is already stored as `string`.
- Home now streams through `HomeContent` with a `HomeSkeleton` fallback. Product, product-detail, related-product, and bundle skeletons reuse card skeletons that mirror the real `aspect-[4/3]`, `aspect-[16/10]`, and `aspect-square` assets, grid gaps, filter-card shape, and button heights to reduce layout shift.
- No new animation dependency was added. All new motion remains hover/transition based using existing tokens and the global reduced-motion rules.
- Post-build Lighthouse fixes: bundle metadata, the Why-card index, and the static-page updated date now use `surface-400` for sufficient contrast; bundle cards use `h2` on the standalone `/bundles` page so headings descend from the page `h1`; the cart chip no longer overrides its accessible name, so the name is derived directly from the visible `Cart` and count text.

## Phase 11: real component artwork decisions

- The SVG hero placeholder and the six category SVGs were replaced with locally stored transparent PNGs derived from Wikimedia Commons photographs. Sources, authors, licenses, and processing notes live in `docs/PLACEHOLDER-ART.md`; the hero composite is shared under CC BY-SA 4.0 because it includes CC BY-SA material.
- The hero is a single composite image so the existing tilt, float, parallax, and `preload` behavior is unchanged. `HERO_ARTWORK` now stores the real intrinsic size (`1338×1085`), the alt text names the visible components, and `unoptimized` was removed because `next/image` optimizes local raster images.
- The SSD and full-tower case had uniform studio backgrounds; an edge-connected color key produced their transparent cutouts. The other four sources were already transparent. All files were trimmed and resized before being written to `public/images/`.
- Category cards and category detail heroes now use `object-contain` with padding instead of `object-cover`, so tall or wide component cutouts are not cropped. Remote Supabase image paths still use `unoptimized`.
- Seed paths for the six default categories now use `.png` to match the local filenames; the admin image-picker fallback and typed defaults were updated in the same pass. Banner, product, and the three extra seeded categories keep their existing placeholders.
- Markdown/table formatting is handled by Prettier; no new runtime dependency was added for image processing because the one-time asset preparation ran outside the application build.

## Admin bootstrap note (2026-11-25)

- Created the Supabase Auth account `test@test.com` in the configured remote project with `app_metadata.role = "admin"` and email confirmation enabled. Sign-in with that account was verified through the Auth API.
- The requested password was used as provided for this one-off admin account, even though the public signup schema and `pnpm admin:bootstrap` require at least 8 characters. The weaker value is not adopted as an application-wide policy.
- `scripts/create-first-admin.mjs` was updated for `@supabase/auth-js` 2.119.2: `getUserByEmail()` is no longer available, so the lookup now uses paginated `listUsers()`. Re-running the script confirmed the existing user keeps its admin role.
- This workspace has `.env` but no `.env.local`, so the one-off command used `--env-file=.env`. The documented `pnpm admin:bootstrap` script still expects `.env.local`.

## Phase 12 verified conventions (2026-11-25)

- npm registry `latest` values re-confirmed today: Next.js `16.4.6`, React `19.3.1`, `@supabase/supabase-js` `2.119.2`, `@supabase/ssr` `0.12.7`, Tailwind CSS `4.3.5`, Zod `4.6.7`, GSAP `3.15.1`, Prettier `3.10.1`, and Lenis `1.3.28` (patched from `1.3.27`). ESLint `10.15.0` is newest but the pinned `9.39.5` remains necessary for `eslint-config-next@16.4.6` peer compatibility.
- Bundled Next.js 16 docs were re-read: `proxy.ts` must sit beside `app`; `preload` replaces deprecated `priority`; SVG should remain `unoptimized`; Server Actions remain the mutation boundary with `revalidateTag(tag, "max")` for public reads and `updateTag()` for admin read-your-writes.
- Supabase conventions are unchanged: publishable/secret key naming, `getClaims()` for verified server identity, `app_metadata.role` for admin authorization, and RLS policies backed by `public.is_admin()`.

## Phase 12 implementation decisions

- Admin route polish is shared, not duplicated: `AdminRouteSkeleton` and `AdminRouteError` replace per-route loading/error files, `DataTable` scrolls horizontally on small screens, and `AdminToast` auto-dismisses with a manual close button and `aria-live`.
- The mobile admin drawer is a real dialog: Escape closes it, focus moves into it on open and returns to the trigger on close, and `aria-expanded`/`aria-controls` are driven by state. The active nav state uses the shared route constant instead of a hardcoded `/admin` check.
- Hero artwork is admin-editable through `site_content` keys `home.hero.image` and `home.hero.image_alt`. The uploader stores a `site-assets` path, public reads resolve it with `resolveAssetUrl()`, and the built-in PNG remains the fallback when no replacement is stored.
- `next.config.ts` adds a Supabase Storage remote-image pattern derived from `NEXT_PUBLIC_SUPABASE_URL`; no public secret is embedded in the config.
- Bundles remain config-first, but the definitions are now stored as validated JSON in `site_content` under `bundles.definitions`. This avoids a new table, migration, and generated-type change. `BUNDLE_DEFINITIONS` is still the seed/fallback.
- Bundle admin is full CRUD through guarded Server Actions: create, edit, and delete rewrite the validated definitions JSON. Slug/id uniqueness is checked server-side before saving.
- Public hero and bundle reads reuse `getSiteContent()`, so the existing `revalidateTag("site-content", "max")` invalidation covers both new editors.
- Admin queries distinguish an un-migrated Supabase schema from real load failures. Missing relations (`PGRST205` / `42P01`) fall back to built-in defaults or empty admin states so every route remains usable before migrations are applied; invalid rows, permission errors, and transport failures still throw to the shared admin error boundary.
- The cookie-based Supabase server client calls `connection()` before `cookies()`/`getClaims()`. Supabase SSR reads `Date.now()` internally while loading a session; deferring that client to request time follows the Next.js 16 Cache Components guidance and removes `blocking-prerender-current-time` warnings. All session reads are already behind `<Suspense>` or run in Server Actions.
- `BundleTable` is a Client Component because it passes row-specific callbacks into `ConfirmDialog`. Keeping it server-rendered caused React to reject a function prop crossing the server/client boundary.
- **Roles:** there is still exactly one application role, `admin` (`app_metadata.role = "admin"`). No editor, manager, or viewer tier was introduced. Every admin gets the same full capability set: hero artwork, banners, home sections, site content/settings, categories and category images, products and product images, bundles, order viewing, order status updates, and invoice printing.

## Phase 12 verification

- `pnpm check` and `pnpm build` pass. The build route table includes `/admin/bundles`, `/admin/bundles/new`, and `/admin/bundles/[id]` alongside the existing admin routes, all as Partial Prerender routes.
- Production browser smoke test on `http://localhost:3001`: the public home, bundles, categories, and products pages render from typed defaults with no console errors. The authenticated admin shell renders, and the new hero, banner, bundle, category, product, order, content, and settings screens expose their expected forms/panels.
- A follow-up production server on `http://localhost:3002` confirmed the `connection()` fix: login and the authenticated `/admin` shell still work, and the server log contains zero `Date.now()` / `blocking-prerender-current-time` warnings.
- The browser harness never fires `requestAnimationFrame`, so React's streamed Suspense reveal stays hidden there; DOM-level checks and native login submission were used instead. This is a harness limitation, not an application redirect or render failure.
- A follow-up production server confirmed all eight primary admin routes (`/admin`, banners, categories, products, orders, bundles, content, settings) render with no `Site content could not be loaded`, `Functions cannot be passed`, or `Date.now()` errors, even against the un-migrated remote database.
- At the time of this phase the configured remote Supabase project had Auth but no migrated `public` tables (`site_content`, `banners`, `categories`, `products`, `orders` all returned `PGRST205`). Reads used config defaults/empty states so every route remained usable. This was resolved later by applying all remote migrations; see the 2026-11-28 entry below.

## Image upload fix (2026-11-27)

- The configured remote Supabase project had no Storage buckets, so every admin upload failed before a storage path was returned. The three buckets declared in `202611200013_create_storage_policies.sql` (`product-images`, `banners`, `site-assets`) were created there as public buckets with the same size and MIME limits as the migration. Public object URLs were confirmed readable without a token.
- `ImageUploader` now creates a local blob preview as soon as a file is chosen, shows upload progress, keeps failed uploads visible with a retry action, and only writes successful bucket-relative paths to the hidden form fields. Object URLs are revoked on success, removal, retry replacement, and unmount.
- Upload failures map common Storage errors (missing bucket, RLS/permission, MIME type, size limit) to actionable admin messages instead of one generic failure.
- Blob/data URLs are accepted by `resolveAssetUrl()` so local previews can bypass URL construction; next/image already marks these sources unoptimized.
- Client-side URL resolution was the second preview bug: parsing the whole `process.env` object prevented Next from inlining `NEXT_PUBLIC_*` values into the browser bundle, so `resolveAssetUrl()` always threw and returned the fallback. `getPublicEnv()` now reads each public key with an explicit `process.env.NEXT_PUBLIC_*` reference while private keys remain server-only.
- Hero saves were still failing after a successful upload because the configured database has no `public.site_content` table (`PGRST205`). Write actions now detect missing-relation errors and tell admins to apply the Supabase migrations instead of showing the generic content-save failure.
- The hero image validator now accepts the built-in `HERO_ARTWORK.src` value, so saving the default artwork without uploading a replacement is valid. Previously that path failed client-side validation before reaching the database.

## Remote Supabase migrations (2026-11-28)

- The `pc-store` Supabase project was linked with the CLI using the project ref from `NEXT_PUBLIC_SUPABASE_URL`. No database password was required because the CLI used the authenticated login role.
- A dry run listed all 17 migrations as pending. `supabase db push --remote --yes` applied them in order; a follow-up dry run reports `upToDate: true`.
- The three Storage buckets had already been created directly. Migration `202611200013_create_storage_policies.sql` upserted their public/size/MIME configuration and added the missing `storage.objects` policies.
- `GET /rest/v1/site_content` with the secret key now returns HTTP 200 instead of `PGRST205`.
- Production browser test on `http://localhost:3013`: uploaded hero artwork, clicked **Save hero artwork**, saw `Content saved.`, reloaded the page, and confirmed the Supabase path and public thumbnail persisted. The test `site_content` rows and Storage object were deleted afterward.
- Seed data was intentionally not applied; the admin tables remain empty until `supabase db seed` is run. The storefront still renders from typed config defaults.

## Hero, dashboard, and footer polish (2026-11-30)

- The storefront hero no longer has bundled fallback artwork. `HERO_ARTWORK` and `public/images/hero/hero-components.png` were removed, `home.hero.image` defaults to an empty value, and the hero only renders an image when `site_content` provides one. With no stored artwork the copy takes the full width and no placeholder box is shown.
- Hero artwork validation now accepts only uploaded `hero/�` storage paths. The admin form no longer submits a hidden default path, so saving without choosing a file asks for an image instead of silently restoring the old placeholder.
- The green accent circle behind the hero image was removed from `HeroArtwork`; the ambient section glow and the black grounding shadow remain.
- The dashboard now reports live catalog and storefront data: products, categories, bundles, and active banners, plus a Storefront panel showing hero artwork, home-section, and banner status. The always-zero revenue card was dropped, and the recent-orders panel only renders when orders exist. A Needs attention panel appears only when products are low on stock or orders are pending.
- Home-section counts on the dashboard use the same `getHomeSections()` fallback as the storefront, so the panel reflects what the live site actually renders.
- Footer navigation is now brand / Explore / Legal / Contact. Terms & Conditions moved out of Explore into the Legal column through the shared `FooterLinkList` component.

## Empty catalog and bundle builder (2026-11-30)

- All demo catalog data was removed from application code and seed data. `DEFAULT_PRODUCTS`, `DEFAULT_PRODUCT_DETAILS`, `DEFAULT_CATEGORIES`, `DEFAULT_BANNERS`, and the demo `BUNDLE_DEFINITIONS` no longer exist.
- Public queries return empty lists when Supabase has no rows, while real transport or permission failures still surface through the admin error boundary. `supabase/seed.sql` now inserts only structural site content and home sections; categories, products, banners, and bundles are created from the dashboard.
- Categories can be created without a parent. The self-parent refinement now rejects only a non-empty category id that equals `parentId`, so an empty id plus "No parent" is valid.
- Bundle admin now has a product picker backed by `getAdminProductOptions()`. Admins can select existing products or create a product inline through `createQuickProduct`; new products are published immediately and added to the bundle.
- The picker writes the selection into the existing `productSlugs` form field, so the validated JSON stored in `site_content` keeps the same shape. Bundles still require at least two products and resolve only published products on the storefront.
- `bundles.definitions` defaults to `"[]"`, and invalid or missing JSON returns `[]` instead of demo bundles.
- `ConfirmDialog` calls `router.refresh()` after a successful delete so admin tables reflect removals immediately.
- Admin saves now use `updateTag()` through `revalidatePublic()`. `revalidateTag(tag, "max")` kept serving one stale response, so a storefront visit right after creating or deleting a bundle could still show the previous state. `updateTag()` makes the next request wait for fresh cached data, matching the read-your-own-writes rule for Server Actions.
- Unused demo artwork (`public/images/banners/*.svg` and the six category PNGs) was deleted. The neutral SVG product and category fallbacks remain.

## Fixed home layout and PHANTOM identity (2026-12-02)

- The storefront home order is fixed in code: hero, banners, new arrivals, featured products, bundles, categories, why-us, then the remaining informational sections. Bundles are omitted entirely when `getBundles()` returns no valid definitions.
- The fixed composition lives in `src/features/home/config/layout.ts` and `HomeContent.tsx`; Pages only compose. There is no admin home-section builder, and the `home_sections` table is no longer read by the storefront.
- The store name is `PHANTOM`, the header logo is a single bold word, and search submits to `/search?q=...` where products and bundles are both searched.
- Banner admin treats the hero artwork as a fixed first row: it cannot be reordered, hidden, or deleted. Ordinary banners keep CRUD and placement controls, but there is no drag-to-order UI.
- Category admin uses `sort_order` internally for home ordering and `show_on_home` for per-category visibility. The form has no sort-order or published-at inputs; new categories are appended after the current maximum, and slugs are generated server-side from the sanitized name.
- The category form labels the two checks **Visible** and **Home page visible**. Home queries require both publication and `show_on_home = true`, then sort by `sort_order`.
- Uploaded raster images are re-encoded with `sharp` before storage. SVG uploads are rejected when they contain script, event-handler, `foreignObject`, `iframe`, `object`, `embed`, or `javascript:` patterns.
- Loading and layout stability use `nextjs-toploader`, `Spinner`, `LoadingButton`, `FullPageLoader`, `Skeleton`, image fade-in after `onLoad`, `min-h-dvh`, and skeletons that mirror final card/button dimensions. Async buttons keep a stable size, expose `aria-busy`, and do not double-submit.
- Theme tokens live only in `globals.css`: deep green-charcoal blacks, accent green `#b8ff2e`, highlight `#c9b37a`, dark-theme only. Components contain no hardcoded hex values or inline `style={{}}`; hover/focus motion is transform/opacity only and covered by the reduced-motion override.

## Authentication expansion (2026-12-02)

- Email/password login and registration remain Server Actions validated with Zod. Registration collects name, email, password, and an explicit policies checkbox; the password field has an accessible show/hide toggle and enforces at least 8 characters.
- Google sign-in is available on both forms. The Server Action calls `supabase.auth.signInWithOAuth({ provider: "google", options: { redirectTo } })`, where `redirectTo` points at `/auth/callback` with a validated `next` value.
- `/auth/callback` accepts either an OAuth `code` (exchanged with `exchangeCodeForSession`) or an email `token_hash` (verified with `verifyOtp`). Redirect targets are always re-validated with `safeNextPath()`; the fallback is `/orders`.
- Signup stores `full_name`, `accepted_policies`, and `policies_accepted_at` in user metadata and sends the confirmation email back through `/auth/callback?next=/orders`.
- Header auth entries use icon-only links with accessible names; mobile navigation keeps explicit text actions. Failed OAuth returns to `/login?error=oauth` and renders a friendly message.

## Paymob card payments (2026-12-02)

- Card payments use Paymob's Intention API (`POST https://accept.paymob.com/v1/intention/` with `Authorization: Token <secret key>`) and render the returned payment key in Paymob's hosted iframe inside the checkout page. Only COD and card are offered.
- `PAYMOB_SECRET_KEY`, `PAYMOB_HMAC_SECRET`, `PAYMOB_INTEGRATION_ID`, and `PAYMOB_IFRAME_ID` are server-only environment values. Card payments stay disabled unless all four are present; `.env.example` documents them. `PAYMOB_API_KEY` is not used by the Intention flow and was removed from validation.
- The intention includes the authoritative EGP total in piasters, the order number as the item name, the order UUID as `special_reference` (retries use a unique `<order number>-<timestamp>` value so Paymob does not treat the intention as a duplicate), and the checkout shipping details as Paymob billing data.
- Order payment state is stored on `public.orders` through migration `202612020001_add_order_payment_fields.sql`: `payment_provider`, `payment_status`, `paymob_order_id`, `paymob_transaction_id`, and `paid_at`. Unique partial indexes prevent duplicate Paymob ids.
- Both Paymob callbacks are verified with HMAC-SHA-512 and a constant-time comparison. The message concatenates, in Paymob's documented order: `amount_cents`, `created_at`, `currency`, `error_occured`, `has_parent_transaction`, transaction `id`, `integration_id`, `is_3d_secure`, `is_auth`, `is_capture`, `is_refunded`, `is_standalone_payment`, `is_voided`, order `id`, `owner`, `pending`, `source_data.pan`, `source_data.sub_type`, `source_data.type`, and `success`.
- The processed callback is `POST /api/payments/paymob`; the response callback is `GET /api/payments/paymob/response`. The response endpoint accepts Paymob's real `order` query key as well as the documented `order_id` spelling.
- Reconciliation is idempotent and only runs after signature verification. It matches the Paymob order id, rejects transactions from a different integration id, requires the amount in cents and currency to match the stored order, ignores pending transactions, and never downgrades `paid` or `refunded` orders. Refunded transactions set `payment_status = refunded`; successful ones set `paid`, `paid_at`, and move a pending order to `paid`.
- The response callback only drives the customer experience. The acknowledged source of truth is the processed webhook, which can arrive even when the customer never returns. Both endpoints revalidate the `orders` cache tag.
- Paymob dashboard configuration required outside this repo: set the integration's processed callback URL to `${NEXT_PUBLIC_SITE_URL}/api/payments/paymob`, its response callback URL to `${NEXT_PUBLIC_SITE_URL}/api/payments/paymob/response`, and use the same test/live mode for the secret key, HMAC secret, integration id, and iframe id.
- The missing Paymob credentials in this workspace prevent live card verification; the card option stays disabled until they are set, and COD remains the active checkout path. Complete a test-mode card payment after the four values and dashboard callbacks are configured.
- `pnpm check` and `pnpm build` pass after the payment and auth changes. The new order-payment migration was applied to the linked Supabase project and a follow-up dry run reported no pending migrations.

## Signed-in header, order queries, and card retry (2026-12-03)

- The store header now reflects the session. `HeaderActions` renders icon links to `/orders` and an icon-only logout form for signed-in visitors, and login/register icons otherwise. The mobile panel keeps explicit text actions and shows "My orders" plus logout when signed in.
- The header auth state is read inside a `Suspense` boundary (`HeaderAuthActions`), so storefront pages stay partially prerendered: the static shell ships the signed-out icons and the per-request hole streams the real state. The fallback and resolved actions have identical icon sizes, so no layout shift is introduced.
- The cart indicator aria-label pluralises correctly ("Cart, 1 item" vs "Cart, 2 items") using `NAV_LABELS.cartItem` / `cartItems`.
- `getAdminOrders()` now selects `payment_provider` and `payment_status`. The shared `orderRowSchema` started requiring those fields when payments were added, and the admin list was throwing its load error because the explicit column list omitted them. Detail queries already used `*` and were unaffected.
- Orders with a failed or abandoned card payment expose a **Retry card payment** action on the order detail page. `retryOrderPayment` is a Server Action that re-checks ownership through RLS, requires a pending order, the Paymob provider, and a payment status that is neither `paid` nor `refunded`, then creates a new intention and stores the new Paymob order id. `canRetryCardPayment()` is shared by the action and the UI so both agree.
- Retries send `special_reference = "<order number>-<timestamp>"`; the first intention keeps the order UUID. Correlation still uses the stored Paymob order id, so the reference shape is only merchant-facing.
- Card payments remain disabled without the four Paymob values, so the retry action returns "This order can no longer be paid online" instead of reaching Paymob. The pending-order path is ready but unverified end to end.
- Local verification with the production build: a COD order completed through the UI (cart, checkout, order detail), the admin orders list rendered it, and the order was deleted with its stock restored afterwards. `POST /api/payments/paymob` returned 400 for a malformed body and 401 for a well-formed body with a bad HMAC; the response callback redirected to `/orders?payment=failed`.
- CLS measured with `PerformanceObserver` on the production build was 0.00 on `/`, `/products`, `/products/test`, and `/checkout`, and 0.077 on `/orders` (footer settled after fonts loaded), all under the 0.1 target. Lighthouse in the in-app browser reported Accessibility, Best Practices, and SEO each at 100 on the home page; performance and real-device runs still need a hosted environment.
- Live card testing is still blocked by the missing Paymob credentials and dashboard callback configuration. Google OAuth likewise needs the provider configured in Supabase/Google before it can be exercised.

## Why PHANTOM bento and contact CTA (2026-12-03)

- The Why PHANTOM cards use a `variant` prop (`default` | `featured`). The featured "Upgrade advice" card spans two columns and two rows on desktop and renders the primary "Ask a builder" CTA. Both variants keep the same border, spotlight, reveal, and hover styling.
- Desktop uses a 4-column, 2-row bento: "Verified parts" and "Fast delivery" stack in column 1, "Upgrade advice" spans columns 2-3 across both rows, and "Builder-tested picks" occupies column 4 across both rows. Feature data carries an explicit `placement` so the grid stays declarative. Mobile is one column; at `sm` both the featured and tall cards span the full two-column width.
- No WhatsApp URL existed in config, so the CTA derives its link from the editable `contact.phone` site setting through `whatsappUrl()` (`src/lib/format/whatsapp-url.ts`, local numbers get the +20 country code) and falls back to `mailto:` with `contact.email`. The component contains no hardcoded URL.

## Compact bento halves and global grid (2026-12-03)

- The two stacked Why PHANTOM cards use a third `compact` variant that turns horizontal at `lg` (icon/index block beside text, smaller padding and type). Each stacked card is now about half the height of the two-row featured/tall cards: measured 132 px rows at 1440 px wide, with the featured card at 284 px (`2 x 132 + 20 gap`), so the bento reads as one row per card with the first two sharing a row's height.
- A single `GridBackground` server component (`src/components/layout/GridBackground.tsx`) owns the public site backdrop: a `position: fixed`, `inset-0`, `-z-10` layer with a 40 px white grid at 3.5% opacity, a top-down radial mask, and two brand-green radial glows. It renders once per public layout (`(store)` and `(auth)`) and on the root 404/error fallbacks, never in `/admin`.
- The base page colour moved from `body` to `html`; `body` is now transparent and no longer paints its own gradient, so the fixed grid stays visible behind every public section. Section-level grid/glow duplicates were removed from Why PHANTOM and the auth shell, while intentional solid surfaces (cards, hero artwork overlay, footer panel) were left opaque.
- Because the grid is decorative and fixed, it adds no layout height: verified zero horizontal overflow at 390 px and 1440 px, and the hero still paints above the grid (`-z-10` with an isolated hero section).

## Header account menu and protected account pages (2026-12-04)

- The header account area is now one control: `components/layout/header/AccountButton.tsx`. `HeaderAuthActions` resolves `{ id, fullName, email }` on the server with `getSessionUser()` and passes it through `HeaderActions`. The Suspense fallback uses a same-sized `AccountPlaceholder`, so the session stream does not shift the header.
- A verified guest gets a single 40 px user-icon link to `/login` with `aria-label="Log in"`. A signed-in user gets a 34 px accent-green initial inside the existing 40 px slot. Hover and open states use a 2 px accent ring with a 3 px black offset.
- The signed-in dropdown stays mounted and toggles opacity, translate, scale, pointer events, and visibility. It is 250 px wide, right-aligned, bounded by `calc(100vw-1.5rem)`, and uses the 300 ms expo curve. Profile, Orders, and Log out stagger in with 45 ms animation delays; the menu item hover keeps the requested green tint, white text, green icon, and 3 px horizontal nudge. Reduced motion disables the transitions and stagger.
- The account menu closes on outside pointer-down, Escape (returning focus to the button), item selection, and route changes. It exposes `aria-haspopup`, `aria-expanded`, `aria-controls`, `role="menu"`, and `role="menuitem"`, with Arrow Up/Down plus Home/End focus movement. `useClickOutside` is the shared outside-click hook.
- `lucide-react` is still not installed. The account menu therefore keeps the project rule of no new dependencies and uses the local SVG icon set (`UserIcon`, `LogOutIcon`, and a new `PackageIcon`).
- `/account` redirects to `/account/profile`. Both `/account/profile` and `/account/orders` are protected server pages: `requireSessionUser()` redirects guests to `/login`, and the visible content streams behind a skeleton Suspense boundary.
- Profile name updates are validated with Zod and written to Supabase Auth `user_metadata.full_name` through a Server Action. Email is displayed read-only, and password updates use a second Zod-validated Server Action with `supabase.auth.updateUser`. The header reads the updated metadata after the layout revalidation.
- `/account/orders` reuses the RLS-scoped `getMyOrders()` query and `OrdersList`; an empty account shows the shared `EmptyState` with a link back to products. The signed-in mobile-nav Orders action now points at `/account/orders`.
- Logout remains a single Server Action that calls `supabase.auth.signOut()`, revalidates the root layout, and redirects home. The dropdown form and the mobile nav share it.
- Verification: `pnpm check` and `pnpm build` pass; the guest icon, signed-in menu state, keyboard focus/Escape behavior, account tabs, and protected-route redirect were exercised in the production build.

## Guest checkout and staff-only auth (2026-12-05)

- Customer accounts were removed. `/login`, `/signup`, `/auth/callback`, `/account`, and `/account/*` no longer exist, and the storefront header no longer renders an account control or auth links. The only auth surface is the admin guard: any unauthenticated `/admin` request renders the staff sign-in form in place, and `adminLoginAction` signs out any session whose `app_metadata.role` is not `admin` before rejecting it. Registration is disabled by omission; accounts are created outside the app.
- Checkout is guest-only. `orders.user_id` is nullable (migration `202612050001_guest_checkout.sql`), and `place_order` accepts `p_user_id = null` while still requiring the JSON payloads. The RPC is executable only by `service_role`, so the public API cannot create arbitrary orders. RLS still denies anonymous order reads.
- The checkout form now collects a required email address (`CHECKOUT_FIELDS.email`) next to name, phone, governorate, city, address, and notes. Zod issues carry field-specific messages, and failed submits return the raw values so the form repopulates. The governorate field is a required native `<select>` with a placeholder and all 27 governorates instead of a free-text input plus datalist.
- Order tracking replaces customer order history. `/orders` takes an order number plus the checkout email, and `lookupOrder` queries with the service-role client, compares the normalised email in code, then sets the httpOnly `phantom_order_access` cookie for that single order and redirects to `/orders/[id]`. The detail route and `retryOrderPayment` both accept that cookie or an admin session, and the admin service-role client is used for the actual reads/writes.
- A successful `placeOrder` grants the same cookie before returning, so the post-checkout redirect and the Paymob callback both land on a viewable order. The cookie lasts 24 hours, is `HttpOnly`, `SameSite=Lax`, path `/`, and `Secure` in production.
- The home hero was replaced by a static server-rendered `HeroBanner` under `features/home`. GSAP, ScrollTrigger, Lenis, the scroll-storytelling steps, and their admin editors were deleted from the repository. Hero and layout minimums use `svh` instead of `dvh`, so mobile browser chrome hiding/showing no longer resizes the first viewport.
- Supabase generated types were amended by hand for `orders.user_id: string | null` because a local `supabase gen types` run needs a container runtime. Re-run `pnpm db:types` after applying the migration.

## Hero loading polish and admin instant-nav validation (2026-12-05)

- The hero no longer has the animated accent-green blur orb. The only remaining decorative layer behind the hero copy/artwork is the dark `black-950 ? black-900` gradient.
- `BLUR_PLACEHOLDER` (`src/lib/constants.ts`) is now a neutral dark SVG instead of dark-with-neon-green circle. `next/image` scales and blurs that placeholder, so the old green dot read as a green highlight behind images before they decoded.
- `HomeSkeleton`/`HomeHeroSkeleton` remain the `Suspense` fallback for `/`. The route is fully prerendered/cached, so on a warm load the fallback is replaced within a frame; under throttled 3G it was measured visible for ~2.3s before the hero streamed in. This is expected: instant cached content is preferred over an artificial skeleton delay.
- `src/app/admin/layout.tsx` exports `instant = false`. The guard intentionally renders the login screen instead of `children` for signed-out visitors, so Next's instant-navigation validation reported `admin/page.tsx ? dropped from rendering`. Opting the auth-gated segment out removes that false-positive dev-overlay warning for every admin page.

## Cart product-detail caching and current conventions (2026-12-05)

- Cart product details are held in a client-memory cache keyed by product ID. Quantity edits only recompute line totals locally; drawer reopen reuses cached details, and adding products fetches only uncached IDs. Server-side checkout still re-reads current prices and stock.
- Official docs and npm metadata checked: Next.js 16.5.0, React 19.3.1, `@supabase/ssr` 0.12.7, `@supabase/supabase-js` 2.120.0, Tailwind CSS 4.3.5, GSAP 3.15.1, and Lenis 1.3.30. The current lockfile remains on Next.js 16.4.6 and Supabase JS 2.119.2; this cart change does not require dependency upgrades, and Lenis is not currently installed.
- Next.js 16 uses `proxy.ts` (not deprecated `middleware.ts`); Supabase SSR recommends `auth.getClaims()` for verified server identity. New Supabase keys use `sb_publishable_...` and server-only `sb_secret_...`; Tailwind v4 uses CSS-first `@theme` tokens. GSAP/ScrollTrigger and Lenis remain client-only animation/scroll tools when used.
- References: [Next.js Proxy convention](https://nextjs.org/docs/app/api-reference/file-conventions/proxy), [Supabase SSR guide](https://supabase.com/docs/guides/auth/server-side/creating-a-client), [Supabase API keys](https://supabase.com/docs/guides/getting-started/api-keys), [React versions](https://react.dev/versions), [Tailwind PostCSS installation](https://tailwindcss.com/docs/installation/using-postcss), [GSAP installation](https://gsap.com/docs/v3/Installation/), and [Lenis docs](https://lenis.dev/).
