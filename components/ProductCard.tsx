import type { ReactNode } from "react";
import Link from "next/link";
import FallbackImage from "./FallbackImage";
import type { MenuItem } from "@/lib/site-data";

type ProductCardProps = {
  item: MenuItem;
  action?: ReactNode;
};

export default function ProductCard({ item, action }: ProductCardProps) {
  const href = `/plat/${item.id}`;
  return (
    <article className="group/product-card bg-white rounded overflow-hidden transition-[translate,scale,transform,box-shadow] flex flex-col border border-line motion-reduce:transition-none hover:-translate-y-0.75 hover:shadow-lift motion-reduce:hover:transform-none motion-reduce:hover:translate-none motion-reduce:hover:scale-none">
      <Link className="media-frame aspect-square bg-placeholder overflow-hidden relative [&_img]:object-cover [&_img]:transition-transform [&_img]:duration-500 [&_img]:size-full group-hover/product-card:[&_img]:scale-[1.025] motion-reduce:[&_img]:transition-none" href={href} tabIndex={-1} aria-hidden="true">
        <FallbackImage src={item.image} alt="" width="900" height="900" loading="lazy" fallback="Photo du plat indisponible" />
        {item.badge && <span className="absolute left-4 top-4 z-2 bg-paper/96 text-ink text-[12px] font-bold tracking-[0.08em] uppercase px-3 py-2.25 border border-ink/8">{item.badge}</span>}
      </Link>
      <div className="pt-5.5 pb-5 flex flex-col flex-1 px-5.5 gap-2.5 max-xs:p-4.5">
        <div className="flex justify-between items-baseline gap-4">
          <h3 className="font-serif text-[30px] leading-[1.1] font-semibold text-ink max-xs:text-[27px]"><Link className="text-inherit no-underline hover:text-ember" href={href}>{item.name}</Link></h3>
          <p className="text-[15px] font-bold text-ember whitespace-nowrap tracking-[0.01em] tabular-nums">{item.priceLabel}</p>
        </div>
        <p className="text-[14px] leading-[1.75] text-muted mb-2">{item.description}</p>
        <div className="mt-auto flex items-center justify-between pt-2 gap-3">
          <Link className="pt-2 text-[13px] font-bold tracking-[0.06em] uppercase text-ink border-b border-b-line-strong pb-0.75 transition-colors hover:text-ember hover:border-ember" href={href}>Voir le détail</Link>
          {action}
        </div>
      </div>
    </article>
  );
}
