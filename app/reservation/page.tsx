import Breadcrumb from "@/components/Breadcrumb";
import FallbackImage from "@/components/FallbackImage";
import ReservationForm from "@/components/ReservationForm";

export const metadata = {
  title: "Réserver une table | Okuko Bonamoussadi",
  description: "Demandez une table chez Okuko à Bonamoussadi, Douala : choisissez une date, une heure et le nombre de personnes, puis envoyez votre demande sur WhatsApp. Confirmation par le restaurant.",
  openGraph: {
    title: "Réserver une table | Okuko Bonamoussadi",
    description: "Demandez une table chez Okuko à Bonamoussadi. Le message part sur WhatsApp, la réservation est confirmée par le restaurant.",
    type: "website",
    locale: "fr_CM"
  }
};

export default function ReservationPage() {
  return (
    <>
    {/* HERO : promesse claire + étapes */}
    <section className="bg-reservation-hero border-b border-b-line pt-11 pb-15 max-sm:pt-7 max-sm:pb-11 max-sm:px-0" aria-labelledby="reservation-hero-title">
      <div className="wrap grid grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] items-center gap-14 max-lg:grid-cols-1 max-lg:gap-8">
        <div className="[&_.section-title]:text-[clamp(44px,5.6vw,78px)] [&_.section-title]:mb-5.5 [&_.section-title_em]:italic [&_.section-title_em]:text-ember [&_.section-title_em]:font-medium max-sm:[&_.section-title]:text-[clamp(40px,12vw,56px)]">
          <Breadcrumb current="Réservation" />
          <h1 className="section-title" id="reservation-hero-title">Réserver<br /><em>une table.</em></h1>
          <p className="text-[18px] leading-[1.8] text-muted max-w-140 mb-7 max-sm:text-[16.5px]">Dites-nous quand vous venez et à combien. Okuko vous confirme la table sur WhatsApp.</p>
          <ol className="flex flex-col gap-3">
            <li className="flex items-start text-[14.5px] leading-[1.65] text-ink-soft gap-3.5">
              <span className="shrink-0 basis-6.5 mt-px rounded-full bg-card inline-flex items-center justify-center text-[12px] font-bold text-ember size-6.5 border border-line-strong" aria-hidden="true">1</span>
              <span>Vous remplissez la demande.</span>
            </li>
            <li className="flex items-start text-[14.5px] leading-[1.65] text-ink-soft gap-3.5">
              <span className="shrink-0 basis-6.5 mt-px rounded-full bg-card inline-flex items-center justify-center text-[12px] font-bold text-ember size-6.5 border border-line-strong" aria-hidden="true">2</span>
              <span>WhatsApp s’ouvre avec le message. Vous le relisez et vous l’envoyez.</span>
            </li>
            <li className="flex items-start text-[14.5px] leading-[1.65] text-ink-soft gap-3.5">
              <span className="shrink-0 basis-6.5 mt-px rounded-full bg-card inline-flex items-center justify-center text-[12px] font-bold text-ember size-6.5 border border-line-strong" aria-hidden="true">3</span>
              <span>Okuko vous répond pour confirmer la table.</span>
            </li>
          </ol>
        </div>

        <div className="relative">
          <div className="media-frame aspect-[5/4.1] rounded-xs bg-placeholder max-lg:aspect-[16/9] max-lg:max-h-110 [&_img]:object-cover [&_img]:size-full">
            <FallbackImage src="/photos/poulet-entier.jpg" alt="Poulet braisé entier servi sur une assiette avec des oignons" width="1400" sizes="(max-width: 1000px) 100vw, 50vw" height="1050" fetchPriority="high" loading="eager" decoding="async" fallback="Photo indisponible" />
          </div>
          <p className="absolute bottom-5 flex items-start bg-night/84 backdrop-blur-[8px] rounded-xs text-cream text-[13px] leading-[1.6] inset-x-5 px-4.5 py-3.5 border border-cream/14 gap-2.5 max-sm:bottom-3 max-sm:inset-x-3 max-sm:px-3.5 max-sm:py-3 [&_.dot]:mt-1.75 [&_.dot]:bg-gold [&_.dot]:shadow-[0_0_0_4px_--alpha(var(--color-gold)/16%)] [&_strong]:block [&_strong]:text-[12px] [&_strong]:font-bold [&_strong]:tracking-[0.08em] [&_strong]:uppercase [&_strong]:text-gold [&_strong]:mb-0.5">
            <span className="dot" aria-hidden="true"></span>
            <span><strong>Attendez la réponse</strong>Votre table est réservée quand Okuko a confirmé. Photo d’illustration.</span>
          </p>
        </div>
      </div>
    </section>

    {/* FORMULAIRE + RÉCAPITULATIF LIVE */}
    <section className="section section--paper" aria-labelledby="reservation-form-title">
      <div className="wrap">
        <ReservationForm />
      </div>
    </section>
    </>
  );
}
