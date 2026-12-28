/** Règles de réservation : dates locales (sans décalage UTC), validation et formatage. */
import { isValidPhone } from "./ui.ts";

const MAX_PEOPLE = 20;
const pad2 = (n: number) => String(n).padStart(2, "0");

export function toISODate(date: Date) {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}

function parseISODate(value: string) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!m) return null;
  const date = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  return toISODate(date) === value ? date : null;
}

export function formatDateFR(iso: string) {
  const date = parseISODate(iso);
  if (!date) return iso;
  const label = date.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  return label.charAt(0).toUpperCase() + label.slice(1);
}

export function formatTimeFR(time: string) {
  return time.replace(":", "h");
}

export function validateReservation({ name, phone, date, time, people }: Record<string, string>, now = new Date()) {
  const errors: Record<string, string> = {};
  if (name.length < 2) errors.name = "Veuillez indiquer votre nom complet.";

  if (!phone) errors.phone = "Veuillez indiquer votre numéro de téléphone.";
  else if (!isValidPhone(phone)) errors.phone = "Numéro invalide. Exemple : +237 672 68 76 79.";

  const today = toISODate(now);
  if (!date) errors.date = "Veuillez choisir une date.";
  else if (!parseISODate(date)) errors.date = "Date invalide. Choisissez une date à partir d’aujourd’hui.";
  else if (date < today) errors.date = "La date choisie est déjà passée. Choisissez aujourd’hui ou une date à venir.";

  if (!time) errors.time = "Veuillez choisir une heure.";
  else if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) errors.time = "Heure invalide. Exemple : 19:30.";
  else if (date === today && time <= `${pad2(now.getHours())}:${pad2(now.getMinutes())}`) {
    errors.time = "Cette heure est déjà passée pour aujourd’hui. Choisissez une heure à venir ou une autre date.";
  }

  const count = Number(people);
  if (!people) errors.people = "Veuillez indiquer le nombre de personnes.";
  else if (!Number.isInteger(count) || count < 1) errors.people = "Indiquez un nombre de personnes valide (1 minimum).";
  else if (count > MAX_PEOPLE) errors.people = "Pour plus de 20 personnes, contactez directement Okuko par téléphone ou WhatsApp.";
  return errors;
}
