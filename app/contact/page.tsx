import type { ReactNode } from "react";
import Breadcrumb from "@/components/Breadcrumb";
import Icon from "@/components/Icon";
import ContactForm from "@/components/ContactForm";
import { RESTAURANT, getWhatsAppLink } from "@/lib/site-data";

export const metadata = {
  title: "Contact | Okuko Bonamoussadi",
  description: "Contactez Okuko à Bonamoussadi, face Men Travel, Douala : téléphone, WhatsApp, e-mail, adresse, Google Maps, réseaux sociaux et formulaire de message prérempli.",
  openGraph: {
    title: "Contact | Okuko Bonamoussadi",
    description: "Téléphone, WhatsApp, e-mail et adresse d’Okuko à Bonamoussadi, face Men Travel, Douala.",
    type: "website",
    locale: "fr_CM"
  }
};

const TEL = `tel:${RESTAURANT.phone}`;
const MAILTO = `mailto:${RESTAURANT.email}`;
const EXTERNAL = { target: "_blank", rel: "noopener" };

const CHANNELS = [
  { label: "Téléphone", value: RESTAURANT.phoneDisplay, note: "Appel direct", href: TEL },
  { label: "WhatsApp", value: "Écrire sur WhatsApp", note: "Commandes, réservations, questions", href: RESTAURANT.whatsappUrl, ...EXTERNAL },
  { label: "E-mail", value: RESTAURANT.email, note: "Demandes écrites", href: MAILTO },
];

function InfoItem({ label, note, big, children }: { label: string; note?: ReactNode; big?: boolean; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[150px_minmax(0,1fr)] border-b border-b-line items-baseline py-5 gap-5 max-sm:grid-cols-1 max-sm:px-0 max-sm:py-4 max-sm:gap-1.5">
      <dt className="text-[12px] font-bold tracking-[0.08em] uppercase text-muted">{label}</dt>
      <dd className="text-[16px] leading-[1.75] text-ink wrap-anywhere [&>a]:text-ink [&>a]:border-b [&>a]:border-b-line-strong [&>a]:transition-colors [&>a:hover]:text-ember [&>a:hover]:border-ember data-big:font-serif data-big:text-[28px] data-big:leading-[1.25] data-big:font-semibold data-big:[&>a]:inline-block" data-big={big || undefined}>
        {children}
        {note && <span className="block font-sans text-[13.5px] font-normal leading-[1.7] text-muted mt-1 [&_a]:text-ember [&_a]:border-b [&_a]:border-b-ember/35">{note}</span>}
      </dd>
    </div>
  );
}

export default function ContactPage() {
  return (
    <>
    {/* HERO NUIT + CANAUX DIRECTS */}
    <section className="relative overflow-hidden text-cream pt-11.5 pb-17.5 bg-night bg-contact-hero max-sm:pt-7 max-sm:pb-12 max-sm:px-0 after:absolute after:bottom-0 after:h-px after:bg-contact-hero-after after:inset-x-0 before:absolute before:rounded-full before:pointer-events-none before:z-0 before:-right-35 before:-top-50 before:bg-contact-hero-before before:size-140" aria-labelledby="contact-hero-title">
      <div className="wrap relative z-1">
        <Breadcrumb current="Contact" light />
        <div className="grid grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] items-end mt-3 gap-14 max-lg:grid-cols-1 max-lg:items-start max-lg:gap-9">
          <div>
            <h1 className="font-serif text-[clamp(54px,7.4vw,100px)] leading-[0.92] font-semibold tracking-[-0.02em] text-cream mb-5.5 max-sm:text-[clamp(46px,14vw,64px)] [&_em]:italic [&_em]:text-gold [&_em]:font-medium" id="contact-hero-title">On vous<br /><em>répond.</em></h1>
            <p className="max-w-130 text-[18px] leading-[1.8] text-sand max-sm:text-[16.5px]">Appelez, écrivez sur WhatsApp ou passez nous voir à Bonamoussadi, face Men Travel.</p>
          </div>
          <nav className="flex flex-col border-t border-t-cream/16" aria-label="Canaux de contact directs">
            {CHANNELS.map(({ label, value, note, ...link }) => (
              <a key={label} className="group/contact-channel grid grid-cols-[112px_minmax(0,1fr)_auto] items-center border-b border-b-cream/14 text-cream transition-[background-color,padding-left] px-1 py-4.5 gap-4 max-sm:grid-cols-[minmax(0,1fr)_auto] max-sm:gap-y-1 max-sm:gap-x-3.5 max-sm:px-0.5 max-sm:py-4 hover:bg-white/[0.035] hover:pl-3" {...link}>
                <span className="text-[12px] font-bold tracking-[0.08em] uppercase text-gold max-sm:col-span-full">{label}</span>
                <span className="font-serif text-[25px] leading-[1.2] text-cream wrap-anywhere max-sm:text-[22px] [&_small]:block [&_small]:font-sans [&_small]:text-[13px] [&_small]:text-night-faint [&_small]:mt-0.5">{value}<small>{note}</small></span>
                <Icon name="arrow" className="text-[18px] text-gold transition-transform group-hover/contact-channel:translate-x-1" />
              </a>
            ))}
          </nav>
        </div>
      </div>
    </section>

    {/* COORDONNÉES + ACCÈS */}
    <section className="section section--paper" aria-labelledby="contact-info-title">
      <div className="wrap grid grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] items-start gap-11 max-lg:grid-cols-1 max-lg:gap-9">
        <div>
          <div className="[&_.section-title]:mb-4.5 [&_.lead]:mb-7">
            <h2 className="section-title" id="contact-info-title">Nous joindre,<br />où nous trouver.</h2>
          </div>
          <dl className="border-t border-t-line-strong">
            <InfoItem label="Téléphone" big note="Pour commander ou poser une question.">
              <a href={TEL}>{RESTAURANT.phoneDisplay}</a>
            </InfoItem>
            <InfoItem label="WhatsApp" big note="Commandes, réservations et questions.">
              <a href={RESTAURANT.whatsappUrl} {...EXTERNAL}>Écrire sur WhatsApp</a>
            </InfoItem>
            <InfoItem label="E-mail" big note="Pour toute demande écrite.">
              <a href={MAILTO}>{RESTAURANT.email}</a>
            </InfoItem>
            <InfoItem label="Adresse" note={`Point de repère : ${RESTAURANT.address.landmark}.`}>
              {RESTAURANT.address.full}
            </InfoItem>
            {/* Affichés uniquement s’ils sont confirmés dans site-data.ts */}
            {RESTAURANT.hours.status === "confirme" ? (
              <InfoItem label="Horaires">{RESTAURANT.hours.label}, {RESTAURANT.hours.detail}</InfoItem>
            ) : (
              <InfoItem
                label="Horaires"
                note={<>
                  <a href={getWhatsAppLink("Bonjour Okuko, quels sont vos horaires d’ouverture ?")} {...EXTERNAL}>Demandez-les sur WhatsApp</a>
                  {" "}avant de vous déplacer.
                </>}
              >
                Ouvert tous les jours, heures à confirmer.
              </InfoItem>
            )}
          </dl>
        </div>

        <aside className="relative overflow-hidden bg-night text-cream rounded-xs p-8.5 border border-white/8 max-sm:px-5.5 max-sm:py-6.5 before:absolute before:pointer-events-none before:bg-contact-visit-before before:inset-0 [&>*]:relative" aria-labelledby="contact-visit-title">
          <h2 className="font-serif text-[40px] leading-[1.05] font-semibold text-cream mb-4.5 max-sm:text-[34px]" id="contact-visit-title">Bonamoussadi,<br />face Men Travel.</h2>
          <p className="text-[17px] leading-[1.8] text-sand mb-6">{RESTAURANT.address.full}</p>
          <div className="flex flex-wrap mb-4.5 gap-3">
            <a className="btn btn--primary" href={RESTAURANT.geo.mapsUrl} {...EXTERNAL}>Ouvrir dans Google Maps</a>
            <a className="btn btn--ghost-light" href={TEL}>Appeler Okuko</a>
          </div>

          <div className="pt-5 border-t border-t-white/12">
            <p className="text-[12px] font-bold tracking-[0.08em] uppercase text-night-faint mb-2.5">Réseaux sociaux</p>
            <div className="flex flex-wrap gap-y-2.5 gap-x-6 [&_a]:inline-flex [&_a]:items-center [&_a]:pb-1 [&_a]:text-cream [&_a]:text-[15px] [&_a]:font-medium [&_a]:border-b [&_a]:border-b-cream/28 [&_a]:transition-colors [&_a]:gap-2 [&_a:hover]:text-gold [&_a:hover]:border-gold">
              <a href={RESTAURANT.socials.facebook} {...EXTERNAL}><span>Facebook</span><Icon name="external" /></a>
              <a href={RESTAURANT.socials.instagram} {...EXTERNAL}><span>Instagram</span><Icon name="external" /></a>
            </div>
          </div>
        </aside>
      </div>
    </section>

    {/* FORMULAIRE : WHATSAPP OU E-MAIL */}
    <section className="section section--warm border-t border-t-line" aria-labelledby="contact-form-title">
      <div className="wrap grid grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] items-start gap-12 max-lg:grid-cols-1 max-lg:gap-8 [&>*]:min-w-0">
        <div className="sticky top-24 max-lg:static [&_.section-title]:mb-4.5 [&_.lead]:mb-5.5 [&_.note-box]:mb-5.5 [&_.note-box]:bg-paper-tint">
          <h2 className="section-title" id="contact-form-title">Écrivez-nous.</h2>
          <p className="lead">WhatsApp pour une question rapide, l’e-mail pour une demande plus longue.</p>
          <div className="note-box">
            <strong>Vous gardez la main.</strong> Le formulaire prépare le message, puis ouvre WhatsApp ou votre messagerie. Rien ne part avant que vous l’envoyiez.
          </div>
          <p className="text-[14px] leading-[1.85] text-muted [&_a]:text-ember [&_a]:border-b [&_a]:border-b-ember/35 [&_a]:wrap-anywhere [&_a:hover]:border-ember">
            Ou directement : <a href={MAILTO}>{RESTAURANT.email}</a>, <a href={TEL}>{RESTAURANT.phoneDisplay}</a>.
          </p>
        </div>

        <div className="bg-card rounded-xs p-9 border border-line max-sm:px-5 max-sm:py-6">
          <ContactForm />
        </div>
      </div>
    </section>
    </>
  );
}
