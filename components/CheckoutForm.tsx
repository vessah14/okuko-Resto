"use client";
import { useState, type FormEvent } from "react";
import Feedback, { type FeedbackState } from "./Feedback";
import Field from "./Field";
import { getWhatsAppLink } from "@/lib/site-data";
import type { CartSummary } from "@/lib/store";
import { buildWhatsAppOrderMessage, isValidPhone, readForm, toast } from "@/lib/ui";

const DELIVERY = "Livraison (à confirmer)";
const MODE_HINTS: Record<string, string> = {
  "À emporter": "Vous récupérez votre commande chez Okuko.",
  "Sur place": "Vous mangez au restaurant.",
  [DELIVERY]: "Okuko confirme la zone, les frais et le délai.",
};

function validate({ name, phone, mode, address }: Record<string, string>) {
  const errors: Record<string, string> = {};
  if (name.length < 2) errors.name = "Veuillez indiquer votre nom.";
  if (!phone) errors.phone = "Veuillez indiquer un numéro de téléphone.";
  else if (!isValidPhone(phone)) errors.phone = "Numéro invalide. Exemple : +237 672 68 76 79.";
  if (mode === DELIVERY && address.length < 4) errors.address = "Indiquez votre quartier ou un repère pour la livraison.";
  return errors;
}

export default function CheckoutForm({ summary }: { summary: CartSummary }) {
  const [mode, setMode] = useState("À emporter");
  const [errors, setErrors] = useState<Record<string, string | undefined>>({});
  const [feedback, setFeedback] = useState<FeedbackState>({});
  const [submitting, setSubmitting] = useState(false);
  const [sentUrl, setSentUrl] = useState<string | null>(null);
  const isDelivery = mode === DELIVERY;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting || summary.isEmpty) return;
    const form = e.currentTarget;
    const data = readForm(form);
    const found = validate(data);
    setErrors(found);
    const [firstInvalid] = Object.keys(found);
    if (firstInvalid) {
      setFeedback({ type: "error", text: "Il manque une information. Corrigez les champs en rouge." });
      (form.elements.namedItem(firstInvalid) as HTMLElement).focus();
      return;
    }

    // La commande n’est confirmée qu’après envoi dans WhatsApp et réponse d’Okuko.
    const url = getWhatsAppLink(buildWhatsAppOrderMessage({ ...(data as { name: string; phone: string; mode: string }), summary }));
    window.open(url, "_blank", "noopener");
    setSentUrl(url);
    setFeedback({ type: "success", text: "WhatsApp est ouvert avec votre commande. Envoyez le message, puis attendez la réponse d’Okuko." });
    toast("Commande prête à envoyer dans WhatsApp.", "success");
    setSubmitting(true);
    setTimeout(() => setSubmitting(false), 1200);
  };

  const handleChange = (e: FormEvent<HTMLFormElement>) => {
    const field = e.target as HTMLInputElement;
    setErrors({ ...errors, [field.name]: undefined });
    if (feedback.type === "error") setFeedback({});
  };

  return (
    <form className="flex flex-col gap-4 [&_.field_label]:mb-2" noValidate onSubmit={handleSubmit} onChange={handleChange}>
      <Field id="order-name" name="name" label="Nom" type="text" autoComplete="name" required placeholder="Votre nom" error={errors.name} />
      <Field id="order-phone" name="phone" label="Téléphone" type="tel" autoComplete="tel" required placeholder="Ex : 6 72 68 76 79" error={errors.phone} />
      <Field
        as="select"
        id="order-mode"
        name="mode"
        label="Mode"
        required
        value={mode}
        onChange={(e) => setMode(e.target.value)}
        hint={<p className="field-hint">{MODE_HINTS[mode]}</p>}
      >
        {Object.keys(MODE_HINTS).map((option) => <option key={option}>{option}</option>)}
      </Field>
      <Field
        id="order-address"
        name="address"
        label={isDelivery ? "Quartier / adresse (livraison)" : "Quartier / adresse (pour livraison)"}
        type="text"
        autoComplete="street-address"
        required={isDelivery}
        placeholder="Quartier, repère…"
        error={errors.address}
      />
      <Field id="order-time" name="time" label="Heure souhaitée" type="text" placeholder="Ex : 13h30, dès que possible" />
      <Field as="textarea" id="order-note" name="note" label="Précisions (facultatif)" rows={3} placeholder="Sans piment, extra sauce, allergie…" />

      <Feedback type={feedback.type}>{feedback.text}</Feedback>
      {sentUrl && <a className="inline-link self-start text-[14px] font-medium" href={sentUrl} target="_blank" rel="noopener">WhatsApp ne s’est pas ouvert ? Ouvrir la commande</a>}

      <button type="submit" className="btn btn--primary btn--full" disabled={summary.isEmpty || submitting}>
        {submitting ? "Ouverture de WhatsApp…" : "Envoyer la commande sur WhatsApp"}
      </button>
      <p className="text-[13px] leading-[1.7] text-muted mt-3.5">Aucun paiement sur le site.</p>
    </form>
  );
}
