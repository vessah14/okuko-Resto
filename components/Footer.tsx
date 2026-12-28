import type { ReactNode } from "react";
import Link from "next/link";
import { RESTAURANT } from "@/lib/site-data";

const TEL = `tel:${RESTAURANT.phone}`;
const LINKS = [
  ["Accueil", "/"],
  ["Le menu", "/menu"],
  ["Commander", "/commande"],
  ["Réserver", "/reservation"],
  ["À propos", "/a-propos"],
  ["Contact", "/contact"],
  ["Crédits photos", "/a-propos#credits"],
];

function ContactItem({ label, children }: { label: string; children: ReactNode }) {
  return (
    <li className="flex flex-col gap-1">
      <span className="text-[12px] font-bold tracking-[0.1em] uppercase text-night-faint">{label}</span>
      {children}
    </li>
  );
}

export default function Footer() {
  return (
    <footer className="bg-night text-sand [&_:focus-visible]:outline-gold">`r`n<div className="wrap pt-18">
        <div className="flex items-end justify-between pb-10 mb-10 border-b border-b-white/12 gap-8 max-md:flex-col max-md:items-start">
          <div className="max-w-175">
            <h2 className="font-serif text-[clamp(34px,4.5vw,56px)] leading-[1.05] text-cream font-semibold mb-3.5 tracking-[-0.01em]">Le poulet est sur la braise.</h2>
            <p className="text-[17px] leading-[1.8] text-night-muted max-w-145">Commandez sur WhatsApp ou réservez votre table.</p>
          </div>
          <div className="flex flex-wrap shrink-0 items-start gap-3 max-sm:w-full max-sm:flex-col max-sm:[&_.btn]:w-full">
            <a className="btn btn--primary" href={RESTAURANT.whatsappUrl} target="_blank" rel="noopener">Commander sur WhatsApp</a>
            <a className="btn btn--ghost-light" href={TEL}>{RESTAURANT.phoneDisplay}</a>
          </div>
        </div>

        <div className="grid grid-cols-[minmax(0,1.1fr)_minmax(0,0.55fr)_minmax(0,0.85fr)_minmax(0,0.8fr)] pb-10 gap-10 max-2xl:grid-cols-2 max-2xl:gap-8 max-sm:grid-cols-1 max-sm:gap-7">
          <div>
            <div><span className="font-serif text-[42px] leading-none text-cream tracking-[0.08em] uppercase block mb-4.5">{RESTAURANT.name}</span></div>
            <p className="text-[15px] leading-[1.85] text-night-muted max-w-80 mb-5.5">{RESTAURANT.description}</p>
            <div className="flex flex-wrap gap-2.5">
              <a className="inline-flex items-center mr-4 text-[13px] font-semibold text-sand border-b border-b-white/22 transition-colors py-2.5 hover:text-gold hover:border-gold" href={RESTAURANT.socials.facebook} target="_blank" rel="noopener"><span>Facebook</span></a>
              <a className="inline-flex items-center mr-4 text-[13px] font-semibold text-sand border-b border-b-white/22 transition-colors py-2.5 hover:text-gold hover:border-gold" href={RESTAURANT.socials.instagram} target="_blank" rel="noopener"><span>Instagram</span></a>
            </div>
          </div>

          <div>
            <h2 className="text-[12px] font-bold tracking-[0.08em] uppercase text-cream mb-5">Navigation</h2>
            <ul className="flex flex-col gap-1">
              {LINKS.map(([label, href]) => (
                <li key={href}><Link className="inline-block text-night-muted text-[15px] transition-colors py-1 hover:text-cream" href={href}>{label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-[12px] font-bold tracking-[0.08em] uppercase text-cream mb-5">Contact</h2>
            <ul className="flex flex-col gap-3.5">
              <ContactItem label="Adresse"><span className="text-night-muted text-[15px] leading-[1.7]">{RESTAURANT.address.full}</span></ContactItem>
              <ContactItem label="Téléphone"><a className="inline-block text-night-muted text-[15px] transition-colors py-1 hover:text-cream" href={TEL}>{RESTAURANT.phoneDisplay}</a></ContactItem>
              <ContactItem label="WhatsApp"><a className="inline-block text-night-muted text-[15px] transition-colors py-1 hover:text-cream" href={RESTAURANT.whatsappUrl} target="_blank" rel="noopener">Écrire sur WhatsApp</a></ContactItem>
              <ContactItem label="E-mail"><a className="inline-block text-night-muted text-[15px] transition-colors py-1 hover:text-cream" href={`mailto:${RESTAURANT.email}`}>{RESTAURANT.email}</a></ContactItem>
            </ul>
          </div>

          <div>
            <h2 className="text-[12px] font-bold tracking-[0.08em] uppercase text-cream mb-5">Horaires</h2>
            <p className="font-serif text-[28px] text-cream leading-[1.2] mb-2">{RESTAURANT.hours.label}</p>
            <p className="text-[14px] leading-[1.75] text-night-muted mb-4.5">{RESTAURANT.hours.detail}</p>
            <div className="flex flex-wrap gap-2">
              {RESTAURANT.serviceModes.map((m) => (
                <span key={m.id} className="inline-flex text-sand text-[13px] rounded-[3px] px-3 py-2 border border-white/14">{m.label}{m.available === "a_confirmer" && " (à confirmer)"}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="flex justify-between flex-wrap pt-5.5 pb-7 border-t border-t-white/12 text-[13px] text-night-faint gap-4">
          <p>© {new Date().getFullYear()} {RESTAURANT.name}. On est ensemble.</p>
          <p className="text-night-faint">Prix indicatifs, à confirmer avec le restaurant.</p>
        </div>
      </div>
    </footer>
  );
}
