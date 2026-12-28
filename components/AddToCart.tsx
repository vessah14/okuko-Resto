"use client";
import { getWhatsAppLink, type MenuItem } from "@/lib/site-data";
import { addToCart } from "@/lib/store";
import { toast } from "@/lib/ui";

type AddToCartProps = { item: MenuItem; qty?: number; className?: string; label?: string };

/** Ajoute au panier, ou demande le prix sur WhatsApp si le plat n’a pas de prix fixe. */
export default function AddToCart({ item, qty, className, label = "Ajouter au panier" }: AddToCartProps) {
  const handleClick = () => {
    if (item.price) {
      const res = addToCart(item.id, qty);
      if (res.ok) toast(`${qty ? `${qty} × ` : ""}${item.name} ajouté au panier.`, "success");
      else toast(res.message, "error");
      return;
    }
    const message = `Bonjour Okuko, je souhaite commander : ${qty ? `${qty} x ` : ""}${item.name}. Merci de me confirmer le prix et la disponibilité.`;
    window.open(getWhatsAppLink(message), "_blank", "noopener");
  };

  return (
    <button
      type="button"
      className={`click-feedback ${className || ""}`.trim()}
      disabled={!item.available}
      onClick={handleClick}
    >
      {item.price ? label : "Demander le prix"}
      {label !== "Ajouter au panier" && <span className="sr-only"> {item.name} au panier</span>}
    </button>
  );
}
