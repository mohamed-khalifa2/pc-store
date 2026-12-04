import { FooterLinkList } from "@/components/layout/FooterLinkList";
import { FooterSocialLinks } from "@/components/layout/FooterSocialLinks";
import { FOOTER_NAV_ITEMS, FOOTER_POLICY_ITEMS } from "@/components/layout/nav-items";
import { Logo } from "@/components/layout/Logo";
import { Container } from "@/components/ui/Container";
import { FOOTER_LABELS, NAV_LABELS } from "@/lib/constants";
import { safeHref } from "@/lib/format/safe-href";
import { SITE_CONTENT_KEYS } from "@/features/site-content/config/keys";
import { SOCIAL_LINKS } from "@/features/site-content/config/socials";
import { getSiteText } from "@/features/site-content/lib/get-site-text";
import { getSiteContent } from "@/features/site-content/queries/get-site-content";

const FALLBACK_HREF = "#";

export async function Footer() {
  const content = await getSiteContent();
  const socials = SOCIAL_LINKS.flatMap((social) => {
    const value = getSiteText(content, social.key, "");
    const href = safeHref(value, FALLBACK_HREF);
    return href === FALLBACK_HREF ? [] : [{ label: social.label, icon: social.icon, href }];
  });
  const email = getSiteText(content, SITE_CONTENT_KEYS.email, "");
  const phone = getSiteText(content, SITE_CONTENT_KEYS.phone, "");
  const address = getSiteText(content, SITE_CONTENT_KEYS.address, "");
  const shippingNote = getSiteText(content, SITE_CONTENT_KEYS.shippingNote, "");

  return (
    <footer className="border-surface-800 bg-black-950 relative border-t py-16">
      <div className="from-accent/40 via-accent/5 pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r to-transparent" />
      <Container>
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_0.9fr_1.1fr]">
          <div className="space-y-5 md:col-span-2 lg:col-span-1">
            <Logo />
            <p className="text-surface-400 max-w-sm text-sm leading-relaxed">
              {getSiteText(content, SITE_CONTENT_KEYS.footerText, "")}
            </p>
            {socials.length > 0 && (
              <div className="space-y-3">
                <p className="text-surface-400 text-xs font-black tracking-[0.2em] uppercase">
                  {FOOTER_LABELS.follow}
                </p>
                <FooterSocialLinks socials={socials} />
              </div>
            )}
          </div>

          <FooterLinkList
            ariaLabel={NAV_LABELS.footer}
            heading={FOOTER_LABELS.explore}
            items={FOOTER_NAV_ITEMS}
          />

          <FooterLinkList
            ariaLabel={NAV_LABELS.footerLegal}
            heading={FOOTER_LABELS.policies}
            items={FOOTER_POLICY_ITEMS}
          />

          <div>
            <p className="text-surface-400 mb-5 text-xs font-black tracking-[0.2em] uppercase">
              {FOOTER_LABELS.contact}
            </p>
            <div className="text-surface-400 space-y-2 text-sm">
              {email ? (
                <a
                  href={`mailto:${email}`}
                  className="hover:text-accent flex min-h-11 items-center transition-colors duration-[var(--duration-normal)] ease-[var(--ease-out-expo)] lg:min-h-0"
                >
                  {email}
                </a>
              ) : null}
              {phone ? (
                <a
                  href={`tel:${phone.replaceAll(" ", "")}`}
                  className="hover:text-accent flex min-h-11 items-center transition-colors duration-[var(--duration-normal)] ease-[var(--ease-out-expo)] lg:min-h-0"
                >
                  {phone}
                </a>
              ) : null}
              {address ? <p>{address}</p> : null}
              {shippingNote ? (
                <p className="border-accent/40 bg-accent/5 text-accent mt-4 rounded-lg border p-3 text-xs leading-relaxed">
                  {shippingNote}
                </p>
              ) : null}
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
