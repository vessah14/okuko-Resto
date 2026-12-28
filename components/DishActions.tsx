"use client";
import { useState } from "react";
import AddToCart from "./AddToCart";
import QtyControl from "./QtyControl";
import { getWhatsAppLink, type MenuItem } from "@/lib/site-data";

export default function DishActions({ item }: { item: MenuItem }) {
  const [qty, setQty] = useState(1);
  return (
    <div className="flex flex-col items-start gap-4">
      <QtyControl value={qty} onChange={setQty} />
      <div className="flex flex-wrap gap-3 max-sm:flex-col max-sm:items-stretch max-sm:w-full max-sm:[&_.btn]:w-full">
        <AddToCart item={item} qty={qty} className="btn btn--primary" />
        {item.price && (
          <a
          className="btn btn--ghost"
          href={getWhatsAppLink(`Bonjour Okuko, je souhaite commander : ${item.name}. Merci de me confirmer la disponibilité et le prix.`)}
          target="_blank"
          rel="noopener"
        >
          Commander sur WhatsApp
        </a>
        )}
      </div>
    </div>
  );
}
