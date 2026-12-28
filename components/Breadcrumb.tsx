import Link from "next/link";

export type Crumb = { href: string; label: string };

export default function Breadcrumb({ trail = [], current, light }: { trail?: Crumb[]; current: string; light?: boolean }) {
  return (
    <nav className="flex items-center flex-wrap text-[13px] font-medium tracking-[0.08em] uppercase text-muted mb-7 gap-2.5 max-sm:mb-5.5 [&_a]:text-muted [&_a]:transition-colors [&_a]:px-0 [&_a]:py-1 [&_a:hover]:text-ember [&_a:hover]:underline [&_a:hover]:underline-offset-4 [&_[aria-current=page]]:text-ink data-light:text-night-muted data-light:[&_a]:text-sand data-light:[&_a:hover]:text-gold data-light:[&_[aria-current=page]]:text-cream" data-light={light || undefined} aria-label="Fil d’Ariane">
      {[{ href: "/", label: "Accueil" }, ...trail].map(({ href, label }) => (
        <span key={href} className="contents">
          <Link href={href}>{label}</Link>
          <span className="text-line-strong in-data-light:text-night-faint" aria-hidden="true">/</span>
        </span>
      ))}
      <span aria-current="page">{current}</span>
    </nav>
  );
}
