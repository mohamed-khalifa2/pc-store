import Link from "next/link";

type FooterLink = {
  label: string;
  href: string;
};

type FooterLinkListProps = {
  ariaLabel: string;
  heading: string;
  items: readonly FooterLink[];
};

export function FooterLinkList({ ariaLabel, heading, items }: FooterLinkListProps) {
  if (items.length === 0) return null;

  return (
    <nav aria-label={ariaLabel}>
      <p className="text-surface-400 mb-5 text-xs font-black tracking-[0.2em] uppercase">
        {heading}
      </p>
      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="text-surface-300 hover:text-accent text-sm font-bold tracking-[0.08em] uppercase transition-colors duration-[var(--duration-normal)] ease-[var(--ease-out-expo)]"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
