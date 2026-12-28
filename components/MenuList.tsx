import Icon from "./Icon";
import Link from "next/link";
import AddToCart from "./AddToCart";
import ProductCard from "./ProductCard";
import { CATEGORIES, getCategoryLabel, getItemsByCategory, type CategoryId } from "@/lib/site-data";

export type Filter = CategoryId | "all";

export default function MenuList({ filter, onFilter }: { filter: Filter; onFilter?: (id: Filter) => void }) {
  const items = getItemsByCategory(filter);
  const count = `${items.length} plat${items.length > 1 ? "s" : ""}`;
  return (
    <>
      <div className="flex flex-wrap mb-4.5 py-4.5 border-y border-y-line gap-2.5 max-sm:flex-nowrap max-sm:overflow-x-auto max-sm:pb-3.5" role="group" aria-label="Filtrer le menu">
        {[{ id: "all" as const, label: "Tout" }, ...CATEGORIES].map(({ id, label }) => (
          <button
            key={id}
            type="button"
            className="appearance-none bg-transparent text-ink rounded-xs text-[13px] font-bold tracking-[0.08em] uppercase cursor-pointer transition-colors px-4 py-3 border border-line-strong max-sm:shrink-0 hover:bg-cream hover:border-[#AFA193] aria-pressed:bg-ink aria-pressed:text-cream aria-pressed:border-ink focus-visible:outline-ember"
            aria-pressed={filter === id}
            onClick={onFilter && (() => onFilter(id))}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="flex items-center justify-between flex-wrap mb-6.5 gap-4 max-sm:flex-col max-sm:items-start [&_.btn--text]:whitespace-nowrap">
        <p className="text-[14px] text-muted" aria-live="polite">
          {filter === "all" ? count : `${count} dans « ${getCategoryLabel(filter)} »`}
        </p>
        <Link className="btn btn--text" href="/commande">Voir le panier <Icon name="arrow" className="transition-transform group-hover/btn:translate-x-1" /></Link>
      </div>

      <div className="grid grid-cols-3 gap-7 max-xl:grid-cols-2 max-sm:grid-cols-1">
        {items.map((item) => (
          <ProductCard
            key={item.id}
            item={item}
            action={<AddToCart item={item} className="btn btn--primary btn--small" />}
          />
        ))}
      </div>
    </>
  );
}
