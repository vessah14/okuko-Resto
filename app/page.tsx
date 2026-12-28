import Link from "next/link";
import Icon from "@/components/Icon";
import FallbackImage from "@/components/FallbackImage";
import HomeMenu from "@/components/HomeMenu";
import HeroVideo from "@/components/HeroVideo";
import { RESTAURANT } from "@/lib/site-data";

export const metadata = {
  title: "Okuko | Poulet braisé & cuisine maison à Bonamoussadi, Douala",
  description: "Okuko, fast-food camerounais à Bonamoussadi (Douala). Poulet braisé, plantains, salades et plats maison. Commandez sur WhatsApp ou réservez votre table.",
  openGraph: {
    title: "Okuko | Poulet braisé & cuisine maison à Bonamoussadi",
    description: "Poulet braisé, accompagnements et plats maison. Commandez sur WhatsApp au +237 672 68 76 79.",
    type: "website",
    locale: "fr_CM",
    images: "/photos/poulet-braise-quart.jpg"
  }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: RESTAURANT.name,
  description: "Fast-food 100 % camerounais. Poulet braisé, accompagnements et plats maison.",
  servesCuisine: ["Camerounaise", "Grillades", "Poulet braisé"],
  telephone: RESTAURANT.phone,
  email: RESTAURANT.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: RESTAURANT.address.line1,
    addressLocality: RESTAURANT.address.city,
    addressCountry: "CM",
  },
  sameAs: Object.values(RESTAURANT.socials),
  priceRange: "FCFA",
};

export default function HomePage() {
  return (
    <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    {/* HERO */}
    <section className="flex items-end bg-night text-cream overflow-hidden min-h-[calc(100svh_-_122px)] relative isolate max-sm:items-end" data-hero>
      <div className="media-frame bg-night absolute transform-[translate3d(calc(var(--mx,0)_*_-16px),calc(var(--my,0)_*_-10px_+_var(--scroll-y,0px)),0)_scale(1.18)] -inset-0.5 [&_img]:object-cover [&_img]:saturate-72 [&_img]:brightness-72 [&_img]:contrast-102 [&_img]:transition-transform [&_img]:duration-1400 [&_img]:size-full motion-reduce:[&_img]:transition-none! motion-reduce:[&_img]:transform-none! motion-reduce:[&_img]:translate-none! motion-reduce:[&_img]:scale-none!">
        <FallbackImage src="/photos/poulet-braise-quart.jpg" alt="Cuisse de poulet braisée et laquée, avec sa sauce pimentée" width="1800" sizes="100vw" height="1200" fetchPriority="high" loading="eager" decoding="async" fallback="Photo du plat indisponible" />
        <div className="absolute bg-hero-home-scrim inset-0 max-sm:bg-hero-home-scrim-sm" aria-hidden="true"></div>
      </div>

      <HeroVideo />

      <div className="wrap relative z-2 max-w-245 w-[min(var(--container-page),calc(100%_-_48px))] pt-22 pb-15.5 transform-[translate3d(calc(var(--mx,0)_*_9px),calc(var(--my,0)_*_6px),0)] max-sm:w-[min(var(--container-page),calc(100%_-_40px))] max-sm:pt-13 max-sm:pb-10 max-sm:px-0">
        <h1 className="font-serif text-[clamp(52px,7.2vw,104px)] leading-[0.92] tracking-[-0.025em] font-semibold mt-0 mb-7 max-w-230 [text-shadow:0_24px_60px_rgba(0,0,0,0.42)] mx-0">
          <span className="block text-cream">Le goût du braisé,</span>
          <span className="block text-gold-light">comme à la maison.</span>
        </h1>
        <p className="leading-[1.85] mt-0 mb-8.5 max-w-145 text-[19px] text-sand mx-0 max-sm:text-[17px] max-sm:max-w-none">Poulet braisé au feu, plantains tapés et plats camerounais. Mangez sur place, emportez, ou commandez sur WhatsApp.</p>
        <div className="flex flex-wrap mb-10 gap-3.5 max-sm:flex-col max-sm:items-stretch [&_.btn]:min-w-52.5 max-sm:[&_.btn]:min-w-0 max-sm:[&_.btn]:w-full">
          <Link className="btn btn--primary" href="/menu">Voir le menu</Link>
          <a className="btn btn--ghost-light" href="https://wa.me/237672687679?text=Bonjour%20Okuko%2C%20j%27aimerais%20passer%20une%20commande." target="_blank" rel="noopener">Commander sur WhatsApp</a>
        </div>
        <div className="grid grid-cols-[repeat(3,minmax(0,auto))] gap-y-7 gap-x-12 pt-7 border-t border-t-white/18 max-w-205 max-md:grid-cols-1 max-md:gap-4.5">
          <div>
            <span className="block text-[12px] font-bold tracking-[0.08em] uppercase text-night-muted mb-2">Adresse</span>
            <span className="block text-cream leading-[1.6] text-[15px]">Face Men Travel, Bonamoussadi</span>
          </div>
          <div>
            <span className="block text-[12px] font-bold tracking-[0.08em] uppercase text-night-muted mb-2">Commande</span>
            <a className="block text-cream leading-[1.6] text-[15px] underline underline-offset-4 decoration-white/35 hover:text-white hover:decoration-white" href="tel:+237672687679">+237 672 68 76 79</a>
          </div>
          <div>
            <span className="block text-[12px] font-bold tracking-[0.08em] uppercase text-night-muted mb-2">Service</span>
            <span className="block text-cream leading-[1.6] text-[15px]">Sur place &amp; à emporter</span>
          </div>
        </div>
      </div>
    </section>`r`n<HomeMenu />

    {/* HOUSE STORY / EDITORIAL SPLIT */}
    <section className="section section--warm" aria-labelledby="story-title">
      <div className="wrap grid grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] items-end gap-16 max-md:grid-cols-1 max-md:gap-7.5">
        <div className="relative pb-7 max-md:max-w-190 max-md:pb-0">
          <figure className="media-frame aspect-[4/5.1] rounded-xs overflow-hidden max-sm:aspect-[4/4.8]">
            <FallbackImage src="/photos/braise.jpg" alt="Morceaux de poulet sur une grille au-dessus des braises" loading="lazy" decoding="async" width="1200" sizes="(max-width: 1000px) 100vw, 50vw" height="1500" fallback="Photo indisponible" />
          </figure>
          <div className="absolute -right-7 bottom-0 bg-card min-w-55 shadow-[var(--shadow-card)] px-6 py-5.5 border border-line-strong max-md:right-5 max-md:bottom-5 max-sm:relative max-sm:right-auto max-sm:bottom-auto max-sm:-mt-0.5 max-sm:w-full max-sm:min-w-0 max-sm:shadow-none max-sm:border-t-0">
            <p className="text-[12px] font-bold tracking-[0.08em] uppercase text-muted mb-2">Adresse</p>
            <p className="font-serif text-[30px] leading-[1.1] text-ink">Bonamoussadi,<br />face Men Travel</p>
          </div>
        </div>

        <div className="pt-2.5 pb-6 max-sm:pb-0 [&_.lead]:mt-5.5 [&_.lead]:mb-7.5 [&_.lead]:max-w-140">
          <h2 className="section-title" id="story-title">Du poulet au feu,<br />et de quoi l’accompagner.</h2>
          <p className="lead">Okuko est un fast-food camerounais de quartier, à Bonamoussadi. On y braise le poulet au feu et on le sert avec des plantains ou une salade.</p>

          <div className="flex flex-col mb-7.5 border-t border-t-line-strong gap-0">
            <div className="grid border-b border-b-line-strong items-start py-5">
              <h3 className="text-[17px] font-bold text-ink mb-1.5 tracking-[-0.01em]">Cuit à la braise</h3>
              <p className="text-[15px] leading-[1.8] text-muted max-w-120">La cuisson au feu donne le goût fumé et la peau dorée.</p>
            </div>
            <div className="grid border-b border-b-line-strong items-start py-5">
              <h3 className="text-[17px] font-bold text-ink mb-1.5 tracking-[-0.01em]">La portion qu’il vous faut</h3>
              <p className="text-[15px] leading-[1.8] text-muted max-w-120">Un quart, un demi ou un poulet entier, avec l’accompagnement de votre choix.</p>
            </div>
            <div className="grid border-b border-b-line-strong items-start py-5">
              <h3 className="text-[17px] font-bold text-ink mb-1.5 tracking-[-0.01em]">Trois façons de commander</h3>
              <p className="text-[15px] leading-[1.8] text-muted max-w-120">Appelez, écrivez sur WhatsApp ou passez au restaurant.</p>
            </div>
          </div>

          <div className="flex items-center flex-wrap gap-5 max-sm:flex-col max-sm:items-start">
            <Link className="btn btn--primary" href="/a-propos">À propos d’Okuko</Link>
            <Link className="btn btn--text" href="/contact">Nous trouver <Icon name="arrow" className="transition-transform group-hover/btn:translate-x-1" /></Link>
          </div>
        </div>
      </div>
    </section>
    {/* LOCATION / CTA */}
    <section className="section section--paper" aria-labelledby="location-title">
      <div className="wrap grid grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] items-center gap-14 max-md:grid-cols-1 max-md:gap-7.5">
        <div className="[&_.lead]:mt-5 [&_.lead]:mb-7 [&_.lead]:max-w-130">
          <h2 className="section-title" id="location-title">À Bonamoussadi.<br />Face Men Travel.</h2>
          <p className="lead">Venez manger sur place ou récupérer votre commande. Vous pouvez aussi écrire sur WhatsApp avant de passer.</p>

          <div className="grid mb-7.5 py-6 border-y border-y-line-strong gap-5">
            <div>
              <p className="block text-[12px] font-bold tracking-[0.08em] uppercase text-muted mb-1.5">Adresse</p>
              <p className="text-[16px] leading-[1.75] text-ink">Bonamoussadi, en face de Men Travel<br />Douala, Cameroun</p>
            </div>
            <div>
              <p className="block text-[12px] font-bold tracking-[0.08em] uppercase text-muted mb-1.5">Téléphone / WhatsApp</p>
              <p className="text-[16px] leading-[1.75] text-ink"><a className="inline-link" href="tel:+237672687679">+237 672 68 76 79</a></p>
            </div>
            <div>
              <p className="block text-[12px] font-bold tracking-[0.08em] uppercase text-muted mb-1.5">Horaires</p>
              <p className="text-[16px] leading-[1.75] text-ink">Ouvert tous les jours <span className="text-muted">(horaires exacts à confirmer)</span></p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3.5 max-sm:flex-col max-sm:items-stretch">
            <a className="btn btn--primary" href="https://wa.me/237672687679?text=Bonjour%20Okuko%2C%20j%27aimerais%20passer%20une%20commande." target="_blank" rel="noopener">Commander sur WhatsApp</a>
            <Link className="btn btn--ghost" href="/reservation">Réserver une table</Link>
          </div>
        </div>

        <div className="relative">
          <div className="media-frame aspect-[4/3.2] overflow-hidden rounded">
            <FallbackImage src="/photos/poulet-braise-demi.jpg" alt="Morceaux de poulet braisé aux herbes" width="960" height="1280" sizes="(max-width: 1000px) 100vw, 50vw" loading="lazy" fallback="Photo indisponible" />
          </div>
          <a className="block absolute bottom-6 bg-card/96 backdrop-blur-[6px] text-ink max-w-90 shadow-[var(--shadow-card)] transition-[translate,scale,transform,box-shadow] inset-x-6 px-5.5 py-5 border border-ink/10 max-sm:relative max-sm:bottom-auto max-sm:max-w-none max-sm:-mt-px max-sm:border-t-0 max-sm:inset-x-auto hover:-translate-y-0.5 hover:shadow-lift" href="https://www.google.com/maps/search/?api=1&query=Okuko+Bonamoussadi+Men+Travel+Douala" target="_blank" rel="noopener">
            <span className="flex justify-between items-center mb-2.5 gap-3">
              <span className="text-[12px] font-bold tracking-[0.08em] uppercase text-ember">Itinéraire</span>
              <Icon name="external" className="text-[18px] text-ink" />
            </span>
            <span className="block font-serif text-[28px] leading-[1.1] mb-1.5">Ouvrir dans Google Maps</span>
            <span className="block text-[13px] leading-[1.7] text-muted">Bonamoussadi, en face de Men Travel, Douala</span>
          </a>
        </div>
      </div>
    </section>
    </>
  );
}
