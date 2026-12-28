/** Utilitaires partagés : notifications, messages WhatsApp, validation. */

import type { CartSummary } from "./store.ts";

export function toast(message: string, type = "info") {
  let root = document.querySelector(".toast-root");
  if (!root) {
    root = document.createElement("div");
    root.className = "toast-root";
    root.setAttribute("aria-live", "polite");
    root.setAttribute("aria-atomic", "true");
    document.body.append(root);
  }
  const item = document.createElement("div");
  item.className = `toast toast--${type}`;
  item.setAttribute("role", "status");
  const text = document.createElement("p");
  text.className = "toast-msg";
  text.textContent = message;
  item.append(text);
  root.append(item);
  requestAnimationFrame(() => item.classList.add("is-visible"));
  setTimeout(() => {
    item.classList.remove("is-visible");
    setTimeout(() => item.remove(), 220);
  }, 2600);
}

/** Valeurs d'un formulaire, sans espaces superflus. */
export function readForm(form: HTMLFormElement): Record<string, string> {
  return Object.fromEntries(Array.from(new FormData(form), ([key, value]) => [key, String(value).trim()]));
}

type OrderMessage = { name: string; phone: string; mode: string; address?: string; time?: string; note?: string; summary: CartSummary };

export function buildWhatsAppOrderMessage({ name, phone, mode, address, time, note, summary }: OrderMessage) {
  const lines = ["Bonjour Okuko, je souhaite passer une commande.", "", "DÉTAIL DE LA COMMANDE"];
  for (const line of summary.lines) {
    const total = line.lineTotal !== null ? ` = ${line.lineTotalLabel}` : ` (${line.unitPriceLabel})`;
    lines.push(`• ${line.qty} x ${line.name}${total}`);
  }
  lines.push("", `Sous-total : ${summary.totalLabel}${summary.hasUnpriced ? " (+ articles à confirmer)" : ""}`, "");
  lines.push("CLIENT", `Nom : ${name}`, `Téléphone : ${phone}`, `Mode : ${mode}`);
  if (address) lines.push(`Quartier ou adresse : ${address}`);
  if (time) lines.push(`Heure souhaitée : ${time}`);
  if (note) lines.push(`Note : ${note}`);
  lines.push("", "Merci de confirmer la disponibilité, le total final et le délai.");
  return lines.join("\n");
}

export function buildReservationMessage({ name, phone, date, time, people, note }: Record<string, string>) {
  return [
    "Bonjour Okuko, je souhaite réserver une table.",
    "",
    `Nom : ${name}`,
    `Téléphone : ${phone}`,
    `Date : ${date}`,
    `Heure : ${time}`,
    `Nombre de personnes : ${people}`,
    ...(note ? [`Demande particulière : ${note}`] : []),
    "",
    "Merci de me confirmer la disponibilité.",
  ].join("\n");
}

export function buildContactMessage({ name, contact, subject, message }: Record<string, string>) {
  return [
    "Bonjour Okuko,",
    "",
    `Nom : ${name}`,
    `${contact.includes("@") ? "E-mail" : "Téléphone"} : ${contact}`,
    `Sujet : ${subject}`,
    "",
    message,
    "",
    "Merci de me répondre dès que possible.",
  ].join("\n");
}

/**
 * Validation raisonnable des numéros camerounais (et formats internationaux courants).
 * Exemples acceptés : 672687679, 0672687679, +237 672 68 76 79, 237672687679, 6 72 68 76 79.
 */
export function isValidPhone(value: string) {
  const v = value.replace(/[\s().-]/g, "");
  return /^(\+?237)?0?[26-9]\d{7,8}$/.test(v) || /^\+?\d{8,14}$/.test(v);
}

export function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}
