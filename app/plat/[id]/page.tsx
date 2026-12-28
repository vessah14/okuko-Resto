import type { ReactNode } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import DishActions from "@/components/DishActions";
import FallbackImage from "@/components/FallbackImage";
import PageHero from "@/components/PageHero";
import RelatedDishes from "@/components/RelatedDishes";
import { MENU_ITEMS, getItemById } from "@/lib/site-data";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return MENU_ITEMS.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = getItemById((await params).id);
  if (!item) return { title: "Page introuvable | Okuko Bonamoussadi" };
  const title = `${item.name} | Okuko Bonamoussadi`;
  return {
    title,
    description: `${item.name} chez Okuko Bonamoussadi. ${item.description} ${item.priceLabel}.`,
    openGraph: { title, description: item.description, type: "website", locale: "fr_CM", images: item.image },
  };
}

function InfoRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[180px_minmax(0,1fr)] border-b border-b-line py-3.5 gap-4 max-sm:grid-cols-1 max-sm:gap-1">
      <p className="text-[13px] font-bold tracking-[0.08em] uppercase text-muted">{label}</p>
      <p className="text-[15px] leading-[1.75] text-ink">{children}</p>
    </div>
  );
}

export default async function DishPage({ params }: Props) {
  const item = getItemById((await params).id);
  if (!item) notFound();

  return (
    <>
      <PageHero title={item.name} lead={item.description} trail={[{ href: "/menu", label: "Menu" }]} current={item.name} />

      <section className="section section--paper">
        <div className="wrap">
          <div className="grid grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] items-start gap-12 max-md:grid-cols-1 max-md:gap-7">
            <div>
              <div className="media-frame aspect-[4/5] rounded-xs overflow-hidden bg-placeholder max-md:aspect-[4/4.2] max-md:max-h-170 [&_img]:object-cover [&_img]:size-full">
                <FallbackImage src={item.image} alt={item.imageAlt} width="1200" height="1500" sizes="(max-width: 980px) 100vw, 50vw" loading="eager" fallback="Photo du plat indisponible" />
                {item.badge && <span className="absolute left-4 top-4 z-2 bg-paper/96 text-ink text-[12px] font-bold tracking-[0.08em] uppercase px-3 py-2.25 border border-ink/8">{item.badge}</span>}
              </div>
              <p className="mt-3 text-[13px] leading-[1.7] text-muted">Photo d’illustration.</p>
            </div>

            <div className="py-2">
              <div className="flex items-baseline flex-wrap pb-5.5 mb-5.5 border-b border-b-line gap-3.5">
                <p className="text-[28px] font-bold text-ember tracking-[-0.01em]">{item.priceLabel}</p>
                <p className="text-[13px] text-muted leading-[1.6]">{item.price ? "Prix indicatif" : "Okuko vous donne le prix sur WhatsApp"}</p>
              </div>
              <p className="text-[17px] leading-[1.9] text-ink-soft mb-6 max-w-155">{item.details}</p>
              <div className="grid border-t border-t-line mb-7 gap-0">
                <InfoRow label="Disponibilité">{item.available ? "Disponible (selon le jour)" : "Indisponible pour le moment"}</InfoRow>
                <InfoRow label="Service">Sur place ou à emporter. Livraison à confirmer.</InfoRow>
                <InfoRow label="Ingrédients / composition">{item.ingredients.join(", ")}</InfoRow>
                {item.ingredientsNote && <InfoRow label="Note">{item.ingredientsNote}</InfoRow>}
              </div>
              <DishActions item={item} />
              <p className="mt-5 text-[13px] leading-[1.7] text-muted max-w-130">Votre commande part sur WhatsApp. Elle est confirmée quand Okuko vous répond avec le total et le délai.</p>
            </div>
          </div>
        </div>
      </section>

      <RelatedDishes item={item} />
    </>
  );
}
