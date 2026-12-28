"use client";
import { useEffect, useRef, useState } from "react";
import Icon from "./Icon";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { RESTAURANT } from "@/lib/site-data";
import { useCart } from "@/lib/store";

const NAV_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/menu", label: "Menu" },
  { href: "/a-propos", label: "À propos" },
  { href: "/contact", label: "Contact" },
];
const TEL = `tel:${RESTAURANT.phone}`;

function CartLink({ className = "", mobile }: { className?: string; mobile?: boolean }) {
  const { count } = useCart();
  return (
    <Link className={`inline-flex items-center text-ink text-[14px] font-medium transition-colors px-1.5 py-2.5 gap-2 hover:text-ember data-mobile:text-[16px] data-mobile:text-cream data-mobile:px-0 data-mobile:py-3.5 ${className}`.trim()} data-mobile={mobile || undefined} href="/commande">
      <span className="flex items-center" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 8V6a6 6 0 1 1 12 0v2" />
          <path d="M3 8h18l-1 13H4L3 8Z" />
        </svg>
      </span>
      <span>Panier</span>
      <span className="min-w-5 h-5 rounded-[20px] bg-ember text-white text-[12px] font-bold leading-[20px] text-center inline-block tabular-nums px-1.25 data-empty:bg-line-strong data-empty:text-ink-soft in-data-mobile:data-empty:bg-night-mid in-data-mobile:data-empty:text-sand" data-empty={count === 0 || undefined}>{count}<span className="sr-only"> article{count > 1 && "s"}</span></span>
    </Link>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  const isActive = (href: string) => pathname === href || (href === "/menu" && pathname.startsWith("/plat/"));

  useEffect(() => {
    if (!open) return;
    const controller = new AbortController();
    const { signal } = controller;
    document.body.classList.add("nav-open");
    closeRef.current?.focus({ preventScroll: true });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        burgerRef.current?.focus();
      } else if (e.key === "Tab") {
        // Le focus reste dans le menu ouvert
        const focusables = drawerRef.current!.querySelectorAll<HTMLElement>("button, a[href]");
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    }, { signal });
    window.matchMedia("(min-width: 981px)").addEventListener("change", () => setOpen(false), { signal });

    return () => {
      controller.abort();
      document.body.classList.remove("nav-open");
    };
  }, [open]);

  return (
    <>
      <div className="bg-night text-sand text-[13px] tracking-[0.02em] border-b border-b-white/8 relative z-60 print:hidden! [&_:focus-visible]:outline-gold" role="region" aria-label="Infos pratiques">
        <div className="wrap min-h-11 flex items-center justify-between flex-wrap py-2.5 gap-4">
          <p className="flex items-center flex-wrap gap-2.5">
            <span className="dot dot--live" aria-hidden="true" />
            <span className="text-sand font-medium">{RESTAURANT.hours.label}</span>
            <span className="text-night-faint max-sm:hidden" aria-hidden="true">·</span>
            <span className="max-sm:hidden">{RESTAURANT.address.landmark}, {RESTAURANT.address.city}</span>
          </p>
          <div className="flex items-center gap-4.5">
            <a className="text-sand font-medium transition-colors py-1 hover:text-gold" href={TEL}><span>{RESTAURANT.phoneDisplay}</span></a>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-50 bg-paper/94 backdrop-blur-[14px] border-b border-b-line/90 print:hidden! [&_:focus-visible]:outline-gold">
        <div className="wrap min-h-19.5 flex items-center justify-between py-3.5 gap-6 max-sm:min-h-18">
          <Link className="group/brand inline-flex items-center no-underline shrink-0 gap-3.5" href="/">
            <span className="rounded-full flex items-center justify-center text-ember bg-transparent transition-colors size-11 border border-line-strong max-sm:size-10 group-hover/brand:border-ember" aria-hidden="true"><span className="font-serif text-[24px] leading-none font-semibold mt-0.5">O</span></span>
            <span className="flex flex-col leading-none pt-0.5">
              <span className="font-serif text-[30px] font-semibold tracking-[0.08em] text-ink uppercase max-sm:text-[28px]">{RESTAURANT.name}</span>
              <span className="mt-1.5 text-[12px] font-bold tracking-[0.06em] uppercase text-muted">Bonamoussadi · Douala</span>
            </span>
          </Link>

          <nav className="flex items-center gap-7.5 max-md:hidden" aria-label="Navigation principale">
            {NAV_LINKS.map(({ href, label }) => (
              <Link key={href} className="text-[14px] font-medium text-ink-soft relative transition-colors py-2 hover:text-ink after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1.5px] after:bg-ember after:scale-x-0 after:origin-left after:transition-transform hover:after:scale-x-100 aria-[current=page]:after:scale-x-100 aria-[current=page]:text-ink motion-reduce:after:transition-none" href={href} aria-current={isActive(href) ? "page" : undefined}>
                {label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center ml-auto gap-3.5">
            <CartLink className="max-md:hidden" />
            <Link className="btn btn--ghost btn--small max-md:hidden aria-[current=page]:text-ember aria-[current=page]:bg-ember-soft aria-[current=page]:border-ember" href="/reservation" aria-current={isActive("/reservation") ? "page" : undefined}>Réserver</Link>
            <Link className="btn btn--primary btn--small max-md:hidden" href="/commande">Commander</Link>
            <button
              ref={burgerRef}
              type="button"
              className="hidden flex-col items-center justify-center -mr-1.5 rounded size-12 gap-1.75 max-md:inline-flex print:hidden!"
              aria-label="Ouvrir le menu"
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen(!open)}
            >
              <span className="w-6 h-[1.5px] bg-ink block transition-[translate,scale,transform,opacity]" aria-hidden="true" />
              <span className="w-6 h-[1.5px] bg-ink block transition-[translate,scale,transform,opacity]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <div
        ref={drawerRef}
        id="mobile-nav"
        className="group/mobile-nav fixed bg-night/42 z-80 opacity-0 invisible pointer-events-none transition-[opacity,visibility] inset-0 motion-reduce:transition-none print:hidden! [&_:focus-visible]:outline-gold data-open:opacity-100 data-open:visible data-open:pointer-events-auto data-open:transition-opacity"
        data-open={open || undefined}
        aria-hidden={!open}
        onClick={(e) => { if (e.target === e.currentTarget || (e.target as Element).closest("a")) setOpen(false); }}
      >
        <div className="absolute right-0 w-[min(420px,calc(100%_-_24px))] bg-night text-cream pt-6 pb-8 overflow-y-auto translate-x-6 transition-transform duration-260 border-l border-l-white/8 flex flex-col inset-y-0 px-6 motion-reduce:transition-none group-data-open/mobile-nav:translate-x-0">
          <div className="flex items-center justify-between pb-5 mb-2 border-b border-b-white/10 gap-4">
            <span className="text-[12px] font-bold tracking-[0.2em] uppercase text-night-muted">Menu</span>
            <button ref={closeRef} type="button" className="inline-flex items-center justify-center text-cream text-[20px] -mr-2 rounded size-11 hover:bg-white/6" aria-label="Fermer le menu" onClick={() => setOpen(false)}>
              <Icon name="close" />
            </button>
          </div>
          <nav className="flex flex-col py-2.5" aria-label="Navigation mobile">
            {[...NAV_LINKS, { href: "/reservation", label: "Réserver" }].map(({ href, label }) => (
              <Link key={href} className="block font-serif text-[34px] leading-[1.1] text-sand border-b border-b-white/8 transition-[color,padding-left] py-4 hover:text-white hover:pl-1 aria-[current=page]:text-white aria-[current=page]:pl-1" href={href} aria-current={isActive(href) ? "page" : undefined}>{label}</Link>
            ))}
          </nav>
          <div className="flex flex-col py-6 gap-3">
            <CartLink mobile />
            <Link className="btn btn--primary btn--full" href="/commande">Commander maintenant</Link>
            <a className="btn btn--ghost-light btn--full" href={TEL}>Appeler {RESTAURANT.phoneDisplay}</a>
          </div>
          <div className="mt-auto pt-5 border-t border-t-white/10 text-[14px] leading-[1.8] text-night-muted">
            <p>{RESTAURANT.address.full}</p>
            <p className="mt-2.5 text-night-faint text-[13px]">{RESTAURANT.hours.label}. {RESTAURANT.hours.detail}</p>
          </div>
        </div>
      </div>
    </>
  );
}
