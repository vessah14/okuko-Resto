"use client";
import { useState, type ComponentProps, type FormEvent } from "react";
import Feedback, { type FeedbackState } from "./Feedback";
import Field from "./Field";
import { RESTAURANT, getWhatsAppLink } from "@/lib/site-data";
import { buildContactMessage, isValidEmail, isValidPhone, readForm, toast } from "@/lib/ui";

const MESSAGE_MAX = 1200;

function validate({ name, contact, subject, message }: Record<string, string>) {
  const errors: Record<string, string> = {};
  if (name.length < 2) errors.name = "Veuillez indiquer votre nom.";
  if (!contact) errors.contact = "Veuillez indiquer un téléphone ou une adresse e-mail.";
  else if (contact.includes("@")) {
    if (!isValidEmail(contact)) errors.contact = "Adresse e-mail invalide. Exemple : nom@email.com.";
  } else if (!isValidPhone(contact)) {
    errors.contact = "Contact invalide. Indiquez un téléphone (ex. : +237 672 68 76 79) ou un e-mail.";
  }
  if (subject.length < 2) errors.subject = "Veuillez préciser le sujet de votre message.";
  if (message.length < 10) errors.message = "Votre message est trop court (10 caractères minimum).";
  else if (message.length > MESSAGE_MAX) errors.message = `Votre message dépasse ${MESSAGE_MAX} caractères.`;
  return errors;
}

export default function ContactForm() {
  const [errors, setErrors] = useState<Record<string, string | undefined>>({});
  const [feedback, setFeedback] = useState<FeedbackState>({});
  const [submitting, setSubmitting] = useState<"whatsapp" | "email" | null>(null);
  const [sent, setSent] = useState<ComponentProps<"a"> | null>(null); // lien de secours du dernier envoi
  const [length, setLength] = useState(0);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    const form = e.currentTarget;
    const channel = ((e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null)?.value === "email" ? "email" : "whatsapp";
    const data = readForm(form);
    const found = validate(data);
    setErrors(found);
    const [firstInvalid] = Object.keys(found);
    if (firstInvalid) {
      setFeedback({ type: "error", text: "Il manque une information. Corrigez les champs en rouge." });
      (form.elements.namedItem(firstInvalid) as HTMLElement).focus();
      return;
    }

    const message = buildContactMessage(data);
    if (channel === "whatsapp") {
      const url = getWhatsAppLink(message);
      window.open(url, "_blank", "noopener");
      setSent({ href: url, target: "_blank", rel: "noopener", children: "WhatsApp ne s’est pas ouvert ? Ouvrir le message sur WhatsApp" });
      setFeedback({ type: "success", text: "WhatsApp est ouvert avec votre message. Il reste à l’envoyer." });
      toast("Message prêt à envoyer dans WhatsApp.", "success");
    } else {
      const url = `mailto:${RESTAURANT.email}?subject=${encodeURIComponent(`Okuko : ${data.subject}`)}&body=${encodeURIComponent(message)}`;
      window.location.href = url;
      setSent({ href: url, children: "Votre messagerie ne s’est pas ouverte ? Ouvrir l’e-mail préparé" });
      setFeedback({ type: "success", text: "Votre messagerie est ouverte avec l’e-mail. Il reste à l’envoyer." });
      toast("E-mail prêt à envoyer.", "success");
    }
    setSubmitting(channel);
    setTimeout(() => setSubmitting(null), 1200);
  };

  const handleChange = (e: FormEvent<HTMLFormElement>) => {
    const field = e.target as HTMLInputElement;
    setErrors({ ...errors, [field.name]: undefined });
    if (feedback.type === "error") setFeedback({});
    if (field.name === "message") setLength(field.value.length);
  };

  return (
    <form className="flex flex-col gap-4.5 [&_.form-grid]:gap-y-4.5 [&_.form-grid]:gap-x-5.5 [&_.field-error]:mt-0 max-sm:[&_.input]:text-[16px] max-sm:[&_.textarea]:text-[16px] max-sm:[&_.form-grid]:gap-4" noValidate onSubmit={handleSubmit} onChange={handleChange}>
      <div className="form-grid">
        <Field id="contact-name" name="name" label="Nom" type="text" autoComplete="name" required maxLength={80} placeholder="Votre nom" error={errors.name} />
        <Field id="contact-reply" name="contact" label="Téléphone ou e-mail" type="text" required maxLength={120} placeholder="Ex : 6 72 68 76 79 ou nom@email.com" error={errors.contact} />
        <Field className="field--full" id="contact-subject" name="subject" label="Sujet" type="text" list="contact-subjects" required maxLength={120} placeholder="Ex : Question sur un plat, commande pour un groupe…" error={errors.subject} />
        <datalist id="contact-subjects">
          <option value="Question sur un plat" />
          <option value="Commande ou réservation" />
          <option value="Livraison" />
          <option value="Événement ou groupe" />
          <option value="Autre demande" />
        </datalist>
        <Field
          as="textarea"
          className="field--full"
          id="contact-message"
          name="message"
          label="Message"
          rows={5}
          required
          maxLength={MESSAGE_MAX}
          placeholder="Décrivez votre demande…"
          hint={<p className="field-hint text-right -mt-0.5">{length} / {MESSAGE_MAX}</p>}
          error={errors.message}
        />
      </div>

      <Feedback type={feedback.type}>{feedback.text}</Feedback>
      {sent && <a className="inline-link self-start text-[13.5px] font-medium" {...sent} />}

      <div className="flex flex-wrap gap-3 max-sm:flex-col [&_.btn]:flex-[1_1_220px] max-sm:[&_.btn]:flex-none max-sm:[&_.btn]:w-full">
        <button type="submit" value="whatsapp" className="btn btn--primary" disabled={!!submitting}>
          {submitting === "whatsapp" ? "Ouverture de WhatsApp…" : "Envoyer sur WhatsApp"}
        </button>
        <button type="submit" value="email" className="btn btn--ghost" disabled={!!submitting}>
          {submitting === "email" ? "Ouverture de la messagerie…" : "Envoyer par e-mail"}
        </button>
      </div>

    </form>
  );
}
