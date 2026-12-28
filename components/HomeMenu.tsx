import Link from "next/link";
import AddToCart from "./AddToCart";
import FallbackImage from "./FallbackImage";
import { getItemById } from "@/lib/site-data";

const pick = (...ids: string[]) => ids.flatMap((id) => getItemById(id) ?? []);
const [star] = pick("poulet-braise-quart");
const PRICED = pick("poulet-braise-demi", "combo-solo", "salade-okuko", "plantains-tapes");
const ON_ORDER = pick("poulet-dg", "poulet-entier", "poulet-mayo");
const ZOOM = "transition-transform duration-600 motion-reduce:transition-none";

/** Les plats de l’accueil : le quart en vedette, les autres prix en liste, puis les plats sur commande. */
export default function HomeMenu() {
  return (
    <section className="section section--paper" aria-labelledby="menu-preview-title">
      <div className="wrap">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
          <h2 className="section-title" id="menu-preview-title">Le poulet braisé,<br />et ce qui va avec.</h2>
          <Link className="btn btn--ghost" href="/menu">Voir tout le menu</Link>
        </div>

        <div className="grid grid-cols-2 gap-5 max-md:grid-cols-1" id="featured-grid">
          <article className="group/star relative isolate flex min-h-140 items-end overflow-hidden rounded bg-night text-cream max-sm:min-h-115">
            <div className="media-frame absolute inset-0 -z-1">
              <FallbackImage className={`object-[50%_60%]! group-hover/star:scale-[1.03] ${ZOOM}`} src={star.image} alt={star.imageAlt} width="1200" height="1600" sizes="(max-width: 980px) 100vw, 50vw" loading="lazy" fallback="Photo indisponible" />
              <div className="absolute inset-0 bg-photo-scrim" />
            </div>
            <div className="w-full p-8 max-sm:p-5.5">
              <h3 className="font-serif text-[clamp(34px,3.6vw,48px)] leading-[1.02] font-semibold"><Link className="underline-offset-6 hover:underline" href={`/plat/${star.id}`}>{star.name}</Link></h3>
              <p className="mt-2.5 max-w-100 text-[16px] leading-[1.6] text-sand">Braisé au feu, assaisonné, servi chaud.</p>
              <div className="mt-5.5 flex flex-wrap items-center justify-between gap-4">
                <p className="text-[30px] leading-none font-bold text-gold-light tabular-nums">{star.priceLabel}</p>
                <AddToCart item={star} className="btn btn--primary" />
              </div>
            </div>
          </article>

          <div className="price-list-panel flex flex-col rounded border border-night bg-night px-8 py-4 text-cream max-sm:px-5 max-sm:py-2">
            <div className="flex flex-1 flex-col divide-y divide-white/12">
            {PRICED.map((item) => (
              <article key={item.id} className="grid flex-1 grid-cols-[104px_minmax(0,1fr)_auto] items-center gap-x-5 py-4.5 max-sm:grid-cols-[84px_minmax(0,1fr)] max-sm:gap-x-4">
                <Link className="media-frame block aspect-square overflow-hidden rounded max-sm:row-span-2" href={`/plat/${item.id}`} tabIndex={-1} aria-hidden="true">
                  <FallbackImage src={item.image} alt="" width="208" height="208" sizes="104px" loading="lazy" fallback="Photo indisponible" />
                </Link>
                <div className="min-w-0">
                  <h3 className="font-serif text-[27px] leading-[1.1] font-semibold max-sm:text-[24px]"><Link className="underline-offset-4 hover:underline" href={`/plat/${item.id}`}>{item.name}</Link></h3>
                  <p className="mt-1.5 text-[17px] font-bold text-gold-light tabular-nums">{item.priceLabel}</p>
                </div>
                <AddToCart item={item} label="Ajouter" className="min-h-11 rounded border border-cream/40 px-4.5 text-[14px] font-bold text-cream transition-colors hover:border-gold hover:bg-gold hover:text-ink focus-visible:outline-gold max-sm:mt-2" />
              </article>
            ))}
            </div>
          </div>
        </div>

        <h3 className="mt-14 mb-5 font-serif text-[32px] leading-[1.1] font-semibold text-ink max-sm:mt-11">Sur commande</h3>
        <ul className="grid grid-cols-3 gap-5 max-sm:-mx-5 max-sm:flex max-sm:snap-x max-sm:scroll-px-5 max-sm:gap-3.5 max-sm:overflow-x-auto max-sm:px-5 max-sm:pb-3 max-xs:-mx-4 max-xs:scroll-px-4 max-xs:px-4">
          {ON_ORDER.map((item) => (
            <li key={item.id} className="max-sm:w-[74%] max-sm:shrink-0 max-sm:snap-start">
              <Link className="group/order block" href={`/plat/${item.id}`}>
                <span className="media-frame block aspect-[4/3] overflow-hidden rounded">
                  <FallbackImage className={`group-hover/order:scale-[1.03] ${ZOOM}`} src={item.image} alt="" width="800" height="600" sizes="(max-width: 720px) 74vw, 33vw" loading="lazy" fallback="Photo indisponible" />
                </span>
                <span className="mt-3.5 block font-serif text-[25px] leading-[1.15] font-semibold text-ink underline-offset-4 group-hover/order:underline">{item.name}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-7 border-t border-t-line pt-4.5 text-[14px] leading-[1.7] text-muted">Prix indicatifs, confirmés par Okuko avec votre commande. Pour les plats sur commande, demandez le prix et le délai sur WhatsApp. Photos d’illustration.</p>
      </div>
    </section>
  );
}
