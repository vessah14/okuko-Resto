import Link from "next/link";
import ProductCard from "./ProductCard";
import { MENU_ITEMS, type MenuItem } from "@/lib/site-data";

/** Trois autres plats, ceux de la même catégorie d’abord. */
export default function RelatedDishes({ item }: { item?: MenuItem }) {
  const others = MENU_ITEMS.filter((i) => i.id !== item?.id);
  const related = [
    ...others.filter((i) => i.category === item?.category),
    ...others.filter((i) => i.category !== item?.category),
  ].slice(0, 3);

  return (
    <section className="section section--warm" aria-labelledby="related-title">
      <div className="wrap">
        <div className="section-header section-header--row">
          <div>
            <h2 className="section-title" id="related-title">À goûter aussi.</h2>
          </div>
          <Link className="btn btn--ghost" href="/menu">Voir tout le menu</Link>
        </div>
        <div className="grid-3">
          {related.map((i) => (
            <ProductCard key={i.id} item={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
