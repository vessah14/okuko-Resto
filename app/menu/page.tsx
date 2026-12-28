import { Suspense } from "react";
import PageHero from "@/components/PageHero";
import { RESTAURANT } from "@/lib/site-data";
import Link from "next/link";
import MenuBrowser from "@/components/MenuBrowser";
import MenuList from "@/components/MenuList";

export const metadata = {
  title: "Menu | Okuko Bonamoussadi",
  description: "La carte d’Okuko à Bonamoussadi : poulet braisé, plantains, salades, formules et plats maison. Commandez sur place, à emporter ou via WhatsApp.",
  openGraph: {
    title: "Menu | Okuko Bonamoussadi",
    description: "Poulet braisé, accompagnements, salades et plats maison. Prix affichés à confirmer avec le restaurant.",
    type: "website",
    locale: "fr_CM"
  }
};

export default function MenuPage() {
  return (
    <>
    <PageHero
      title={<>Qu’est-ce que<br />vous mangez ?</>}
      lead="Choisissez vos plats, ajoutez-les au panier, puis confirmez la commande sur WhatsApp."
      current="Menu"
    >
      <dl className="flex flex-wrap gap-y-4.5 gap-x-11 mt-8.5 pt-6.5 border-t border-t-ink/10 max-sm:gap-y-4 max-sm:gap-x-7 max-sm:mt-6.5 max-sm:pt-5">
        <div className="flex flex-col gap-1"><dt className="text-[12px] font-bold tracking-[0.08em] uppercase text-muted">Lieu</dt><dd className="text-[15px] text-ink">Bonamoussadi, Douala</dd></div>
        <div className="flex flex-col gap-1"><dt className="text-[12px] font-bold tracking-[0.08em] uppercase text-muted">Téléphone</dt><dd className="text-[15px] text-ink"><a className="inline-link" href={`tel:${RESTAURANT.phone}`}>{RESTAURANT.phoneDisplay}</a></dd></div>
      </dl>
    </PageHero>

    <section className="section section--paper" aria-labelledby="menu-title">
      <div className="wrap">
        <div className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-end mb-7 gap-8 max-md:grid-cols-1 max-md:gap-3">
          <h2 className="section-title mb-0" id="menu-title">La carte.</h2>
          <p className="text-[15px] leading-[1.85] text-muted max-w-155 justify-self-end max-md:justify-self-start">Photos d’illustration. Les prix sont indicatifs : Okuko vous les confirme avec votre commande.</p>
        </div>

        {/* Filtre lu dans l’URL côté client : la carte complète sert de rendu statique. */}
        <Suspense fallback={<MenuList filter="all" />}>
          <MenuBrowser />
        </Suspense>

        <div className="mt-9 pt-7 border-t border-t-line grid grid-cols-[minmax(0,1fr)_auto] items-start gap-6 max-md:grid-cols-1 [&_.note-box]:max-w-190">
          <div className="note-box">
            <strong>Prix sur demande.</strong> Certains plats se préparent sur commande. Écrivez à Okuko sur WhatsApp pour connaître leur prix et le délai.
          </div>
          <div className="flex flex-wrap justify-end gap-3 max-md:justify-start max-sm:flex-col max-sm:items-stretch max-sm:[&_.btn]:w-full">
            <a className="btn btn--primary" href="https://wa.me/237672687679?text=Bonjour%20Okuko%2C%20j%27aimerais%20passer%20une%20commande." target="_blank" rel="noopener">Commander sur WhatsApp</a>
            <Link className="btn btn--ghost" href="/reservation">Réserver une table</Link>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
