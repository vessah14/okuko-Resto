"use client";
import Icon from "./Icon";
import { useState } from "react";
import { MAX_QTY, clampQty } from "@/lib/store";

type QtyControlProps = { value: number; onChange: (qty: number) => void; onRemove?: () => void; name?: string; small?: boolean };

/** `onRemove` : si fourni, « − » à 1 retire l’article au lieu de rester à 1. */
export default function QtyControl({ value, onChange, onRemove, name, small }: QtyControlProps) {
  // Saisie en cours non valide (champ vide, 0, 99…), corrigée à la sortie du champ.
  const [draft, setDraft] = useState<string | null>(null);

  const commit = (qty: number | string) => {
    setDraft(null);
    onChange(clampQty(qty));
  };

  return (
    <div className="inline-flex items-center bg-card rounded-xs border border-line-strong" data-small={small || undefined}>
      <button
        type="button"
        className="w-11 h-12 inline-flex items-center justify-center text-[20px] text-ink bg-transparent cursor-pointer border-0 hover:bg-cream in-data-small:w-9.5 in-data-small:h-10.5"
        aria-label={`Diminuer ${name ?? "la quantité"}`}
        onClick={() => (value === 1 && onRemove ? onRemove() : commit(value - 1))}
      >
        <Icon name="minus" />
      </button>
      <input
        className="w-14 h-12 text-center text-[15px] font-bold text-ink bg-transparent [appearance:textfield] border-x border-y-0 border-x-line [&::-webkit-outer-spin-button]:[-webkit-appearance:none] [&::-webkit-outer-spin-button]:m-0 [&::-webkit-inner-spin-button]:[-webkit-appearance:none] [&::-webkit-inner-spin-button]:m-0 in-data-small:w-12 in-data-small:h-10.5"
        type="number"
        min="1"
        max={MAX_QTY}
        inputMode="numeric"
        aria-label={name ? `Quantité pour ${name}` : "Quantité"}
        value={draft ?? value}
        onChange={(e) => {
          const text = e.target.value;
          if (text === String(clampQty(text))) commit(text);
          else setDraft(text);
        }}
        onBlur={() => draft !== null && commit(draft)}
      />
      <button type="button" className="w-11 h-12 inline-flex items-center justify-center text-[20px] text-ink bg-transparent cursor-pointer border-0 hover:bg-cream in-data-small:w-9.5 in-data-small:h-10.5" aria-label={`Augmenter ${name ?? "la quantité"}`} onClick={() => commit(value + 1)}><Icon name="plus" /></button>
    </div>
  );
}
