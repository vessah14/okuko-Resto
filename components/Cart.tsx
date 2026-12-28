"use client";
import Link from "next/link";
import CheckoutForm from "./CheckoutForm";
import FallbackImage from "./FallbackImage";
import QtyControl from "./QtyControl";
import { getWhatsAppLink } from "@/lib/site-data";
import { clearCart, removeFromCart, updateQty, useCart, type CartLine } from "@/lib/store";
import { toast } from "@/lib/ui";

function CartItem({ line }: { line: CartLine }) {
  const href = `/plat/${line.id}`;
  const remove = () => {
    removeFromCart(line.id);
    toast(`${line.name} retiré du panier.`);
  };
  return (
    <article className="grid grid-cols-[132px_minmax(0,1fr)] border-b border-b-line items-start py-5.5 gap-5 max-sm:grid-cols-[96px_minmax(0,1fr)] max-sm:gap-3.5">
      <Link className="media-frame w-33 aspect-square rounded-xs overflow-hidden bg-placeholder max-sm:w-24 [&_img]:object-cover [&_img]:size-full" href={href} tabIndex={-1} aria-hidden="true">
        <FallbackImage src={line.image} alt="" width="320" height="320" loading="lazy" sizes="132px" fallback="Photo indisponible" />
      </Link>
      <div className="min-w-0">
        <div className="flex justify-between items-start mb-2 gap-4 max-sm:flex-col max-sm:gap-1.5">
          <div>
            <h3 className="font-serif text-[30px] leading-[1.1] text-ink mt-0 mb-1 font-semibold mx-0 max-sm:text-[26px]"><Link className="text-inherit no-underline hover:text-ember" href={href}>{line.name}</Link></h3>
            <p className="text-[14px] text-muted">{line.unitPriceLabel}{line.unitPrice !== null && " / unité"}</p>
          </div>
          <button type="button" className="text-[13px] font-bold tracking-[0.04em] uppercase text-muted border-t-0 bg-transparent cursor-pointer border-b border-b-transparent whitespace-nowrap py-1.5 border-x-0 hover:text-ember hover:border-b-ember" aria-label={`Retirer ${line.name}`} onClick={remove}>Retirer</button>
        </div>
        {line.note && <p className="text-[13px] text-gold-ink mb-2.5">{line.note}</p>}
        <div className="flex justify-between items-end mt-3.5 flex-wrap gap-4 max-sm:flex-col max-sm:items-start">
          <QtyControl small name={line.name} value={line.qty} onChange={(qty) => updateQty(line.id, qty)} onRemove={remove} />
          <p className="text-right ml-auto tabular-nums max-sm:text-left max-sm:ml-0 [&_strong]:text-[18px] [&_strong]:text-ink">
            <span className="block text-[12px] font-bold tracking-[0.1em] uppercase text-muted mb-1">Sous-total</span>
            <strong>{line.lineTotalLabel}</strong>
          </p>
        </div>
      </div>
    </article>
  );
}

function UnpricedNotice({ lines }: { lines: CartLine[] }) {
  const names = lines.filter((line) => line.unitPrice === null).map((line) => `${line.qty} x ${line.name}`).join(", ");
  return (
    <div className="note-box">
      <strong>Prix à demander.</strong> {names} : ce prix n’est pas compté dans le total. Okuko vous le donne en réponse à votre commande.{" "}
      <a className="inline-link" href={getWhatsAppLink(`Bonjour Okuko, merci de me confirmer le prix et la disponibilité de : ${names}.`)} target="_blank" rel="noopener">Demander le prix maintenant</a>
    </div>
  );
}

export default function Cart() {
  const summary = useCart();
  const total = `${summary.totalLabel}${summary.hasUnpriced ? " (partiel)" : ""}`;

  const handleClear = () => {
    if (!window.confirm("Retirer tous les plats du panier ?")) return;
    clearCart();
    toast("Panier vidé.");
  };

  return (
    <div className="grid grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] items-start gap-10 max-xl:grid-cols-1">
      <div>
        <div className="flex justify-between items-start mb-5 gap-5 max-sm:flex-col max-sm:items-start">
          <div>
            <h2 className="section-title mb-0">Vos plats</h2>
          </div>
          {!summary.isEmpty && <button type="button" className="btn btn--text" onClick={handleClear}>Vider le panier</button>}
        </div>

        <div className="mb-4" aria-live="polite">
          {summary.hasUnpriced && <UnpricedNotice lines={summary.lines} />}
        </div>
        <div className="flex flex-col border-t border-t-line gap-0">
          {summary.isEmpty ? (
            <div className="empty-state mt-2">
              <p className="empty-state-title">Votre panier est vide.</p>
              <p className="empty-state-text">Ajoutez des plats depuis le menu pour préparer votre commande.</p>
              <Link className="btn btn--primary" href="/menu">Voir le menu</Link>
            </div>
          ) : (
            summary.lines.map((line) => <CartItem key={line.id} line={line} />)
          )}
        </div>

        {!summary.isEmpty && <div className="mt-6"><Link className="btn btn--ghost" href="/menu">Ajouter d’autres plats</Link></div>}
      </div>

      <aside className="flex flex-col sticky top-24 gap-6 max-xl:static">
        <div className="bg-card rounded-xs tabular-nums p-7 border border-line max-sm:p-5.5">
          <h2 className="font-serif text-[38px] leading-none text-ink mb-5 font-semibold">Résumé</h2>
          <div className="flex flex-col py-4 border-y border-y-line gap-3">
            <div className="flex justify-between text-[15px] text-muted gap-4 [&_strong]:text-ink"><span>Articles</span><strong>{summary.count}</strong></div>
            <div className="flex justify-between text-[15px] text-muted gap-4 [&_strong]:text-ink"><span>Sous-total</span><strong>{total}</strong></div>
          </div>
          <p className="text-[13px] leading-[1.75] text-muted mx-0 my-4">
            {summary.hasUnpriced
              ? "Total partiel : il manque le prix d’un ou plusieurs plats."
              : "Prix indicatifs, hors livraison."}
          </p>
          <div className="flex justify-between items-baseline pt-4 border-t border-t-line text-[15px] text-ink gap-4 [&_strong]:text-right [&_strong]:text-[28px] max-sm:[&_strong]:text-[24px] [&_strong]:font-serif [&_strong]:font-semibold [&_strong]:text-ink"><span>Total estimé</span><strong>{total}</strong></div>
        </div>

        <div className="bg-card rounded-xs p-7 border border-line max-sm:p-5.5">
          <h2 className="font-serif text-[38px] leading-none text-ink mb-5 font-semibold">Vos informations</h2>
          <p className="text-[15px] leading-[1.75] text-muted mb-5">Vous relisez le message dans WhatsApp avant de l’envoyer.</p>
          <CheckoutForm summary={summary} />
        </div>
      </aside>
    </div>
  );
}
