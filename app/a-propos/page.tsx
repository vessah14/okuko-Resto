import Breadcrumb from "@/components/Breadcrumb";
import Icon from "@/components/Icon";
import Link from "next/link";
import FallbackImage from "@/components/FallbackImage";
import { MENU_ITEMS, PHOTO_CREDITS, RESTAURANT, getCategoryLabel, getFeaturedItems, getItemById, getWhatsAppLink } from "@/lib/site-data";

export const metadata = {
  title: "À propos | Okuko Bonamoussadi",
  description: "Okuko, fast-food camerounais à Bonamoussadi, Douala : poulet braisé, accompagnements et cuisine maison.",
  openGraph: {
    title: "À propos | Okuko Bonamoussadi",
    description: "Okuko, adresse de quartier à Bonamoussadi : poulet braisé au feu, accompagnements, cuisine maison.",
    type: "website",
    locale: "fr_CM"
  }
};

const FACTS = [
  ["Lieu", `${RESTAURANT.address.line1} · ${RESTAURANT.address.city}`],
  ["Spécialité", RESTAURANT.tagline],
  ["Service", "Sur place · À emporter"],
  ["Commande", `${RESTAURANT.phoneDisplay}, appel ou WhatsApp`],
];

const PILLARS = [
  {
    title: "D’abord, la braise",
    text: "Le poulet braisé se commande au quart, au demi ou entier. Il est préparé à la commande et servi chaud.",
    tag: "Poulet & grill",
  },
  {
    title: "Seul ou à plusieurs",
    text: "Le Combo Solo réunit un quart de poulet et des plantains. Pour un groupe, demandez le poulet entier.",
    tag: "Sur place · À emporter",
  },
  {
    title: "Quelqu’un vous répond",
    text: "Vous appelez ou vous écrivez sur WhatsApp, et Okuko confirme le prix et le délai. Le site n’encaisse aucun paiement.",
    tag: "WhatsApp · Téléphone",
  },
];

const GALLERY = ["poulet-braise-demi", "poulet-entier", "poulet-dg", "frites-pommes", "poulet-mayo"].flatMap((id) => getItemById(id) ?? []);

const [spotlight, ...others] = getFeaturedItems();
const onOrder = MENU_ITEMS.filter((item) => item.price === null);

export default function AboutPage() {
  return (
    <>
    {/* HERO IMMERSIF */}
    <section className="relative bg-night text-cream overflow-hidden" aria-labelledby="about-hero-title">
      <div className="media-frame bg-night absolute inset-0 [&_img]:brightness-58 [&_img]:transform-[translate3d(0,calc(var(--depth-n,0)_*_-22px),0)_scale(1.14)]" data-depth aria-hidden="true">
        <FallbackImage src="/photos/braise.jpg" alt="" width="1800" sizes="100vw" height="1200" fetchPriority="high" loading="eager" decoding="async" fallback="Photo indisponible" />
        <div className="absolute bg-about-hero-scrim inset-0"></div>
      </div>
      <div className="wrap relative z-1 pt-14 pb-19 max-lg:pt-10 max-lg:pb-14 max-lg:px-0">
        <Breadcrumb current="À propos" light />
        <div className="grid grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] items-end mt-5 gap-14 max-lg:grid-cols-1 max-lg:items-start max-lg:gap-8.5">
          <div>
            <h1 className="font-serif font-semibold text-[clamp(48px,7vw,96px)] leading-[0.94] tracking-[-0.02em] text-cream mb-6 max-sm:text-[clamp(42px,12vw,58px)] [&_em]:italic [&_em]:text-gold [&_em]:font-medium" id="about-hero-title">Du poulet braisé,<br /><em>face Men Travel.</em></h1>
            <p className="lead--light text-[19px] leading-[1.8] text-sand max-w-140 mb-7.5 max-sm:text-[17px]">Fast-food 100 % camerounais à Bonamoussadi. Du poulet braisé, ses accompagnements et des plats maison, sur place ou à emporter.</p>
            <div className="flex flex-wrap gap-3.5">
              <Link className="btn btn--primary" href="/menu">Voir le menu</Link>
              <Link className="btn btn--ghost-light" href="/contact">Nous trouver</Link>
            </div>
          </div>
          <aside className="bg-night/62 backdrop-blur-[8px] pt-7 pb-4.5 rounded-xs px-7 border border-cream/14 max-lg:max-w-135 max-sm:pt-5.5 max-sm:pb-3.5 max-sm:px-5" aria-label="Repères Okuko">

            <dl className="flex flex-col">
              {FACTS.map(([label, value]) => (
                <div key={label} className="flex flex-col border-t border-t-cream/12 py-3.5 gap-1 first:border-t-0 first:pt-1 [&_dt]:text-[12px] [&_dt]:font-bold [&_dt]:tracking-[0.08em] [&_dt]:uppercase [&_dt]:text-night-faint [&_dd]:font-serif [&_dd]:text-[22px] [&_dd]:leading-[1.25] [&_dd]:text-cream [&_dd]:m-0 max-sm:[&_dd]:text-[20px]"><dt>{label}</dt><dd>{value}</dd></div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>

    {/* PRÉSENTATION */}
    <section className="section section--paper" aria-labelledby="about-intro-title">
      <div className="wrap grid grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] items-end gap-16 max-lg:grid-cols-1 max-lg:gap-8">
        <div className="[&_.section-title]:mb-6 [&_.lead]:mb-4.5 [&_.lead]:max-w-170 [&_.body-text]:max-w-170">
          <h2 className="section-title" id="about-intro-title">On vient surtout<br />pour le poulet braisé.</h2>
          <p className="lead">Okuko est installé à Bonamoussadi, à Douala, en face de Men Travel. Le poulet se prend au quart, au demi ou entier.</p>
          <p className="body-text">Pour commander, appelez ou écrivez sur WhatsApp. Le restaurant vous dit si le plat est disponible et vous donne le total.</p>
          <p className="mt-7 pt-5.5 border-t border-t-line font-serif text-[28px] italic text-ink [&_span]:not-italic [&_span]:font-sans [&_span]:text-[13px] [&_span]:font-bold [&_span]:tracking-[0.08em] [&_span]:uppercase [&_span]:text-muted [&_span]:ml-2.5">Okuko <span>Bonamoussadi · Douala</span></p>
        </div>
        <div className="pb-1.5 [&_.note-box]:bg-paper-tint">
          <div className="note-box">
            <strong>Avant de venir.</strong>{" "}
            Les horaires exacts ne sont pas encore affichés ici. Demandez-les par téléphone ou sur WhatsApp.
          </div>
        </div>
      </div>
    </section>

    {/* IDENTITÉ & PHILOSOPHIE CULINAIRE */}
    <section className="section section--warm" aria-labelledby="about-philosophy-title">
      <div className="wrap">
        <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-end mb-11 gap-10 max-lg:grid-cols-1 max-lg:gap-3.5 [&_.section-title]:mb-0 [&_.lead]:justify-self-end [&_.lead]:max-w-115 max-lg:[&_.lead]:justify-self-start max-lg:[&_.lead]:max-w-155">
          <div>
            <h2 className="section-title" id="about-philosophy-title">Comment on<br />mange chez Okuko.</h2>
          </div>

        </div>
        <div className="grid grid-cols-3 border-t border-t-line-strong max-lg:grid-cols-1">
          {PILLARS.map((pillar) => (
            <article key={pillar.title} className="pt-8 pr-8 pb-0 pl-0 border-r border-r-line max-lg:pt-6.5 max-lg:pb-0 max-lg:border-r-0 max-lg:border-b max-lg:border-b-line max-lg:px-0 not-first:pl-8 last:border-r-0 last:pr-0 max-lg:not-first:pl-0 max-lg:last:border-b-0">

              <h3 className="font-serif text-[34px] leading-[1.1] font-semibold text-ink mb-3.5 max-sm:text-[30px]">{pillar.title}</h3>
              <p className="text-[15.5px] leading-[1.85] text-muted mb-5.5">{pillar.text}</p>
              <span className="block pb-5.5 text-[12px] font-bold tracking-[0.08em] uppercase text-muted">{pillar.tag}</span>
            </article>
          ))}
        </div>
      </div>
    </section>

    {/* CUISINE & PLATS */}
    <section className="section section--night relative overflow-hidden [&_.section-header]:mb-11 [&>.wrap]:relative [&>.wrap]:z-1 before:absolute before:rounded-full before:pointer-events-none before:z-0 before:-right-50 before:-top-60 before:bg-about-kitchen-before before:size-155 after:absolute after:rounded-full after:pointer-events-none after:z-0 after:-left-47.5 after:-bottom-60 after:bg-about-kitchen-after after:size-130" aria-labelledby="about-kitchen-title">
      <div className="wrap">
        <div className="section-header section-header--row">
          <div>
            <h2 className="section-title section-title--light" id="about-kitchen-title">Le poulet et<br />ce qui va avec.</h2>
          </div>
          <p className="lead--light max-w-107.5 justify-self-end text-[16px] leading-[1.8] max-lg:justify-self-start max-lg:max-w-140">Le quart de poulet, les plantains, la salade et le combo. Prix indicatifs.</p>
        </div>
        <div className="grid grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] gap-y-8 gap-x-10 items-start max-lg:grid-cols-1">
          <article className="group/about-spotlight bg-night-soft rounded-xs overflow-hidden border border-white/8">
            <Link className="media-frame block aspect-[16/10] bg-night-mid [&_img]:object-cover [&_img]:transition-transform [&_img]:duration-600 [&_img]:size-full group-hover/about-spotlight:[&_img]:scale-[1.035]" href={`/plat/${spotlight.id}`} tabIndex={-1} aria-hidden="true">
              <FallbackImage src={spotlight.image} alt="" width="900" sizes="(max-width: 1000px) 100vw, 50vw" height="560" loading="lazy" decoding="async" fallback="Photo indisponible" />
            </Link>
            <div className="pt-6.5 pb-7 px-7 max-sm:pt-5.5 max-sm:pb-6 max-sm:px-5 [&_.badge]:mb-3.5">
              {spotlight.badge && <span className="badge">{spotlight.badge}</span>}
              <h3 className="font-serif text-[40px] leading-[1.05] font-semibold text-cream mb-2.5 max-sm:text-[32px]">{spotlight.name}</h3>
              <p className="text-[15.5px] leading-[1.8] text-night-muted mb-5.5 max-w-130">{spotlight.description}</p>
              <div className="flex items-center justify-between flex-wrap pt-4.5 border-t border-t-white/10 gap-4">
                <span className="text-[22px] font-bold text-gold">{spotlight.priceLabel}</span>
                <Link className="inline-block text-[13px] font-bold tracking-[0.1em] uppercase text-cream pb-1 border-b border-b-cream/35 transition-colors hover:text-gold hover:border-gold" href={`/plat/${spotlight.id}`}>Voir la fiche <Icon name="arrow" /></Link>
              </div>
            </div>
          </article>

          <div className="flex flex-col">
            {others.map((item) => (
              <Link key={item.id} className="group/about-kitchen-row grid grid-cols-[108px_minmax(0,1fr)_auto] items-center border-b border-b-white/10 py-4.5 gap-5 max-sm:grid-cols-[84px_minmax(0,1fr)] max-sm:gap-y-2.5 max-sm:gap-x-3.5 max-sm:px-0 max-sm:py-4 first:pt-0" href={`/plat/${item.id}`}>
                <span className="media-frame block w-27 h-23 rounded-xs bg-night-mid overflow-hidden max-sm:w-21 max-sm:h-19.5 [&_img]:object-cover [&_img]:size-full">
                  <FallbackImage src={item.image} alt="" width="216" sizes="108px" height="184" loading="lazy" decoding="async" fallback="Photo indisponible" />
                </span>
                <span className="block min-w-0">
                  <span className="block font-serif text-[26px] leading-[1.15] font-semibold text-cream mb-1 transition-colors max-sm:text-[23px] group-hover/about-kitchen-row:text-gold">{item.name}</span>
                  <span className="line-clamp-2 text-[13.5px] leading-[1.7] text-night-muted">{item.description}</span>
                </span>
                <span className="text-[15px] font-bold text-gold whitespace-nowrap text-right max-sm:col-start-2 max-sm:text-left">{item.priceLabel}</span>
              </Link>
            ))}
          </div>

          {onOrder.length > 0 && (
            <div className="col-span-full mt-1.5 border-dashed bg-white/[0.025] grid grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] gap-y-5 gap-x-8 items-center rounded-xs px-7 py-6.5 border border-cream/22 max-lg:grid-cols-1 max-sm:px-5 max-sm:py-5.5">
              <div>
                <h3 className="font-serif text-[28px] leading-[1.15] font-semibold text-cream mb-1.5 max-sm:text-[25px]">Sur commande ou selon disponibilité.</h3>
                <p className="text-[14px] leading-[1.75] text-night-muted">Ces plats n’ont pas de prix fixe. Okuko vous donne le tarif et le délai.</p>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {onOrder.map((item) => (
                  <Link key={item.id} className="inline-flex items-baseline rounded-xs text-[13.5px] text-sand transition-colors px-3.5 py-2.5 border border-cream/16 gap-2 hover:bg-gold/8 hover:border-gold [&_small]:text-[12px] [&_small]:text-night-faint" href={`/plat/${item.id}`}>
                    <span>{item.name}</span><small>{item.priceLabel}</small>
                  </Link>
                ))}
              </div>
              <div className="col-span-full flex justify-between items-center gap-y-3.5 gap-x-6 flex-wrap pt-4 border-t border-t-white/10">

                <a
                  className="inline-block text-[13px] font-bold tracking-[0.1em] uppercase text-cream pb-1 border-b border-b-cream/35 transition-colors hover:text-gold hover:border-gold"
                  href={getWhatsAppLink(`Bonjour Okuko, merci de me confirmer le prix et la disponibilité de : ${onOrder.map((item) => item.name).join(", ")}.`)}
                  target="_blank"
                  rel="noopener"
                >
                  Demander les prix sur WhatsApp <Icon name="arrow" />
                </a>
              </div>
            </div>
          )}
        </div>
        <p className="mt-5.5 text-[13px] leading-[1.7] text-night-faint">Photos d’illustration. La disponibilité varie selon le jour.</p>
      </div>
    </section>

    {/* GALERIE PHOTOGRAPHIQUE */}
    <section className="section section--paper" aria-labelledby="about-gallery-title">
      <div className="wrap">
        <div className="section-header section-header--row">
          <div>
            <h2 className="section-title" id="about-gallery-title">La carte en images.</h2>
          </div>

        </div>
        <div className="grid grid-cols-4 auto-rows-[215px] gap-4 max-lg:grid-cols-2 max-lg:auto-rows-[190px] max-sm:auto-rows-[150px] max-sm:gap-2.5">
          {GALLERY.map((item) => (
            <Link key={item.id} className="media-frame group/about-gallery-tile block relative overflow-hidden bg-night-mid rounded-xs first:col-span-2 first:row-span-2 [&_img]:object-cover [&_img]:transition-[translate,scale,transform,filter] [&_img]:duration-700 [&_img]:size-full hover:[&_img]:scale-[1.045] max-sm:first:row-span-2" href={`/plat/${item.id}`}>
              <FallbackImage src={item.image} alt="" width="800" sizes="50vw" height="600" loading="lazy" decoding="async" fallback="Photo indisponible" />
              <span className="absolute top-auto bottom-0 pt-11 pb-4 flex flex-col bg-about-gallery-caption text-cream inset-x-0 px-5 max-sm:pt-7 max-sm:pb-3 max-sm:px-3">
                <span className="block text-[12px] font-bold tracking-[0.08em] uppercase text-gold mb-0.5">{getCategoryLabel(item.category)}</span>
                <span className="block font-serif text-[24px] leading-[1.1] font-semibold max-sm:text-[19px] group-first/about-gallery-tile:text-[34px] max-sm:group-first/about-gallery-tile:text-[26px]">{item.name}</span>
              </span>
            </Link>
          ))}
        </div>

      </div>
    </section>

    <section className="border-t border-t-line py-12" id="credits" aria-labelledby="credits-title">
      <div className="wrap text-[14px] leading-[1.7] text-muted">
        <h2 className="mb-1.5 text-[17px] font-bold text-ink" id="credits-title">Crédits photos</h2>
        <p className="mb-3.5 max-w-170">Ces photos montrent des plats du même type, pas ceux d’Okuko. Elles viennent de Wikimedia Commons et ont été recadrées, et leurs couleurs retouchées. La vidéo de l’accueil vient de <a className="inline-link" href="https://mixkit.co/" target="_blank" rel="noopener">Mixkit</a>.</p>
        <ul className="grid grid-cols-2 gap-x-10 gap-y-1.5 max-md:grid-cols-1">
          {PHOTO_CREDITS.map(({ title, author, license, source }) => (
            <li key={source}><a className="inline-link" href={source} target="_blank" rel="noopener">{title}</a>, {author}, {license}</li>
          ))}
        </ul>
      </div>
    </section>

    {/* CONCLUSION / CTA MENU */}
    <section className="relative overflow-hidden bg-night text-cream" aria-labelledby="about-outro-title">
      <div className="media-frame bg-night absolute inset-0 [&_img]:saturate-50 [&_img]:brightness-50 [&_img]:transform-[translate3d(0,calc(var(--depth-n,0)_*_-26px),0)_scale(1.14)]" data-depth aria-hidden="true">
        <FallbackImage src="/photos/braise.jpg" alt="" width="1800" sizes="100vw" height="900" loading="lazy" decoding="async" fallback="Photo indisponible" />
        <div className="absolute bg-about-outro-scrim inset-0"></div>
      </div>
      <div className="wrap relative z-1 py-26 max-sm:px-0 max-sm:py-18">
        <h2 className="font-serif text-[clamp(42px,5.6vw,76px)] leading-[0.98] font-semibold text-cream mb-4.5 max-w-160" id="about-outro-title">Vous avez faim ?</h2>
        <p className="text-[18px] leading-[1.8] text-sand max-w-140 mb-7">Choisissez vos plats et envoyez la commande sur WhatsApp.</p>
        <div className="flex flex-wrap gap-3.5">
          <Link className="btn btn--primary" href="/menu">Voir le menu</Link>
          <Link className="btn btn--ghost-light" href="/reservation">Réserver une table</Link>
        </div>
      </div>
    </section>
    </>
  );
}
