import Link from "next/link";
import PageHero from "@/components/PageHero";
import RelatedDishes from "@/components/RelatedDishes";

export const metadata = { title: "Page introuvable | Okuko Bonamoussadi" };

export default function NotFound() {
  return (
    <>
      <PageHero title="Page introuvable." lead="Cette page ou ce plat n’existe pas, ou ne figure plus dans la carte." current="Page introuvable">
        <Link className="btn btn--primary mt-6" href="/menu">Voir le menu</Link>
      </PageHero>
      <RelatedDishes />
    </>
  );
}
