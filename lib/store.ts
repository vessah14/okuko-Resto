/**
 * Panier — persistance localStorage, validation stricte, aucune confiance aveugle.
 * Toutes les mutations passent par ici. Seuls id + quantité sont stockés ;
 * les prix et libellés sont relus depuis site-data.ts.
 */
import { useMemo, useSyncExternalStore } from "react";
import { getItemById } from "./site-data.ts";

const STORAGE_KEY = "okuko_cart_v1";
export const MAX_QTY = 20;
const MAX_LINES = 30;

export type CartEntry = { id: string; qty: number };

export function clampQty(value: unknown) {
  const n = Number(value);
  if (!Number.isFinite(n)) return 1;
  return Math.min(MAX_QTY, Math.max(1, Math.floor(n)));
}

export function parseCart(raw: string | null): CartEntry[] {
  let input: unknown;
  try {
    input = JSON.parse(raw ?? "[]");
  } catch {
    return [];
  }
  if (!Array.isArray(input)) return [];
  const seen = new Set<string>();
  const clean: CartEntry[] = [];
  for (const line of input) {
    const id = typeof line?.id === "string" ? line.id.trim() : "";
    if (seen.has(id) || !getItemById(id)) continue; // doublon ou produit inconnu -> ignoré
    clean.push({ id, qty: clampQty(line.qty) });
    seen.add(id);
    if (clean.length >= MAX_LINES) break;
  }
  return clean;
}

function readRaw() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null; // stockage indisponible (restrictions du navigateur) : on continue sans planter
  }
}

const readCart = () => parseCart(readRaw());

function writeCart(lines: CartEntry[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  } catch {
    return false; // quota dépassé ou stockage bloqué
  }
  window.dispatchEvent(new Event("cart:updated"));
  return true;
}

export function summarizeCart(lines: CartEntry[]) {
  let total = 0;
  let count = 0;
  let hasUnpriced = false;

  const detailed = lines.flatMap(({ id, qty }) => {
    const item = getItemById(id);
    if (!item) return [];
    const unitPrice = item.price;
    const lineTotal = unitPrice !== null ? unitPrice * qty : null;
    if (lineTotal !== null) total += lineTotal;
    else hasUnpriced = true;
    count += qty;
    return {
      id,
      name: item.name,
      qty,
      unitPrice,
      unitPriceLabel: item.priceLabel,
      lineTotal,
      lineTotalLabel: lineTotal !== null ? `${lineTotal.toLocaleString("fr-FR")} FCFA` : item.priceLabel,
      image: item.image,
      imageAlt: item.imageAlt,
      note: item.note,
    };
  });

  return {
    lines: detailed,
    count,
    totalLabel: `${total.toLocaleString("fr-FR")} FCFA`,
    hasUnpriced,
    isEmpty: detailed.length === 0,
  };
}

function subscribe(onChange: () => void) {
  window.addEventListener("cart:updated", onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener("cart:updated", onChange);
    window.removeEventListener("storage", onChange);
  };
}

/** Résumé réactif du panier (vide au rendu serveur). */
export function useCart() {
  const raw = useSyncExternalStore(subscribe, readRaw, () => null);
  return useMemo(() => summarizeCart(parseCart(raw)), [raw]);
}

export function addToCart(id: string, qty = 1): { ok: true } | { ok: false; message: string } {
  const item = getItemById(id);
  if (!item) return { ok: false, message: "Ce plat est introuvable." };
  if (!item.available) return { ok: false, message: "Ce plat est indisponible pour le moment." };

  const lines = readCart();
  const existing = lines.find((l) => l.id === id);
  if (existing) {
    existing.qty = clampQty(existing.qty + clampQty(qty));
  } else {
    if (lines.length >= MAX_LINES) return { ok: false, message: "Votre panier contient déjà beaucoup d’articles." };
    lines.push({ id, qty: clampQty(qty) });
  }
  return writeCart(lines)
    ? { ok: true }
    : { ok: false, message: "Votre navigateur bloque l’enregistrement du panier." };
}

export function updateQty(id: string, qty: number) {
  writeCart(readCart().map((l) => (l.id === id ? { id, qty: clampQty(qty) } : l)));
}

export function removeFromCart(id: string) {
  writeCart(readCart().filter((l) => l.id !== id));
}

export function clearCart() {
  writeCart([]);
}

export type CartSummary = ReturnType<typeof summarizeCart>;
export type CartLine = CartSummary["lines"][number];
