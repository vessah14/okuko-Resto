"use client";
import { useState, type FormEvent } from "react";
import Feedback, { type FeedbackState } from "./Feedback";
import Field from "./Field";
import { RESTAURANT, getWhatsAppLink } from "@/lib/site-data";
import { formatDateFR, formatTimeFR, toISODate, validateReservation } from "@/lib/reservation";
import { buildReservationMessage, readForm, toast } from "@/lib/ui";

const EMPTY = { name: "", phone: "", date: "", time: "", people: "", note: "" };

export default function ReservationForm() {
  const [data, setData] = useState<Record<string, string>>(EMPTY);
  const [errors, setErrors] = useState<Record<string, string | undefined>>({});
  const [feedback, setFeedback] = useState<FeedbackState>({});
  const [submitting, setSubmitting] = useState(false);
  const [sentUrl, setSentUrl] = useState<string | null>(null);

  const recap: [string, string][] = [
    ["Nom", data.name],
    ["Téléphone", data.phone],
    ["Date", formatDateFR(data.date)],
    ["Heure", formatTimeFR(data.time)],
    ["Personnes", data.people && `${data.people} personne${Number(data.people) > 1 ? "s" : ""}`],
    ["Précision", data.note],
  ];

  const handleChange = (e: FormEvent<HTMLFormElement>) => {
    const field = e.target as HTMLInputElement;
    setData(readForm(e.currentTarget));
    setErrors({ ...errors, [field.name]: undefined });
    if (feedback.type === "error") setFeedback({});
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    const form = e.currentTarget;
    const values = readForm(form);
    setData(values);
    const found = validateReservation(values);
    setErrors(found);
    const [firstInvalid] = Object.keys(found);
    if (firstInvalid) {
      setFeedback({ type: "error", text: "Il manque une information. Corrigez les champs en rouge." });
      (form.elements.namedItem(firstInvalid) as HTMLElement).focus();
      return;
    }

    // Simple brouillon WhatsApp : la table n’est réservée qu’après confirmation d’Okuko.
    const url = getWhatsAppLink(buildReservationMessage({ ...values, date: formatDateFR(values.date), time: formatTimeFR(values.time) }));
    window.open(url, "_blank", "noopener");
    setSentUrl(url);
    setFeedback({ type: "success", text: "WhatsApp est ouvert avec votre demande. Envoyez le message, puis attendez la confirmation d’Okuko." });
    toast("Demande prête à envoyer dans WhatsApp.", "success");
    setSubmitting(true);
    setTimeout(() => setSubmitting(false), 1200);
  };

  return (
    <div className="grid grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] items-start gap-10 max-lg:grid-cols-1 [&>*]:min-w-0">
      <div className="bg-card rounded-xs p-9 border border-line max-sm:px-5 max-sm:py-6">
        <div className="mb-6.5 pb-5.5 border-b border-b-line">
          <h2 className="font-serif text-[clamp(32px,3.4vw,44px)] leading-[1.05] font-semibold text-ink mb-3" id="reservation-form-title">Quand venez-vous&nbsp;?</h2>
          <p className="text-[15px] leading-[1.75] text-muted max-w-145">Okuko vérifie qu’il reste une table et vous répond sur WhatsApp.</p>
        </div>

        <form className="flex flex-col gap-4.5 [&_.form-grid]:gap-y-4.5 [&_.form-grid]:gap-x-5.5 [&_.field-error]:mt-0 [&_input[type=date]]:min-w-0 [&_input[type=time]]:min-w-0 [&_input::-webkit-calendar-picker-indicator]:opacity-60 [&_input::-webkit-calendar-picker-indicator]:cursor-pointer max-sm:[&_.input]:text-[16px] max-sm:[&_.textarea]:text-[16px] max-sm:[&_.form-grid]:gap-4" noValidate onSubmit={handleSubmit} onChange={handleChange}>
          <div className="form-grid">
            <Field id="res-name" name="name" label="Nom complet" type="text" autoComplete="name" required maxLength={80} placeholder="Ex : Amina Ngono" error={errors.name} />
            <Field id="res-phone" name="phone" label="Téléphone" type="tel" autoComplete="tel" required maxLength={24} placeholder="Ex : 6 72 68 76 79" error={errors.phone} />
            <Field id="res-date" name="date" label="Date souhaitée" type="date" required onFocus={(e) => { e.currentTarget.min = toISODate(new Date()); }} error={errors.date} />
            <Field id="res-time" name="time" label="Heure souhaitée" type="time" required error={errors.time} />
            <Field className="field--people" id="res-people" name="people" label="Nombre de personnes" type="number" inputMode="numeric" min="1" max="20" step="1" required placeholder="Ex : 4" error={errors.people} />
            <p className="self-end mt-0 mb-6 bg-paper-tint rounded-xs text-[13px] leading-[1.65] text-muted mx-0 px-4 py-3 max-sm:mb-0">
              Plus de 20 personnes ? Écrivez directement à Okuko sur{" "}
              <a className="inline-link" href={getWhatsAppLink("Bonjour Okuko, nous souhaitons venir à plus de 20 personnes. Pouvez-vous me dire si c’est possible et comment organiser la réservation ?")} target="_blank" rel="noopener">WhatsApp</a>
              {" "}pour organiser votre venue.
            </p>
            <Field
              as="textarea"
              className="field--full"
              id="res-note"
              name="note"
              label="Précisions (facultatif)"
              rows={3}
              maxLength={500}
              placeholder="Anniversaire, question…"
              hint={<p className="field-hint">500 caractères maximum.</p>}
            />
          </div>

          <Feedback type={feedback.type}>{feedback.text}</Feedback>
          {sentUrl && <a className="inline-link self-start text-[13.5px] font-medium" href={sentUrl} target="_blank" rel="noopener">WhatsApp ne s’est pas ouvert ? Ouvrir le message de réservation</a>}

          <div className="flex [&_.btn]:w-full [&_.btn]:whitespace-normal">
            <button type="submit" className="btn btn--primary" disabled={submitting}>
              {submitting ? "Ouverture de WhatsApp…" : "Envoyer la demande sur WhatsApp"}
            </button>
          </div>
          <p className="text-[13px] leading-[1.7] text-muted mt-3.5">Vous relisez le message dans WhatsApp avant de l’envoyer.</p>
        </form>
      </div>

      <aside className="sticky top-24 flex flex-col gap-4.5 max-lg:static" aria-labelledby="reservation-recap-title">
        <div className="bg-night text-cream rounded-xs p-7.5 border border-white/8 max-sm:px-5.5 max-sm:py-6">
          <h2 className="font-serif text-[38px] leading-[1.05] font-semibold text-cream mb-4.5 max-sm:text-[34px]" id="reservation-recap-title">Votre demande</h2>
          <dl className="flex flex-col border-t border-t-white/12">
            {recap.map(([label, value]) => (
              <div key={label} className="grid grid-cols-[108px_minmax(0,1fr)] border-b border-b-white/10 text-[14px] py-3 gap-3.5 max-sm:grid-cols-[92px_minmax(0,1fr)] [&_dt]:text-[12px] [&_dt]:font-bold [&_dt]:tracking-[0.08em] [&_dt]:uppercase [&_dt]:text-night-faint [&_dt]:pt-0.75 [&_dd]:text-cream [&_dd]:leading-[1.55] [&_dd]:wrap-anywhere [&_dd]:whitespace-pre-line [&_dd]:m-0 [&_dd[data-empty]]:text-night-faint">
                <dt>{label}</dt>
                <dd data-empty={!value || undefined}>{value || "À remplir"}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4.5 bg-gold/10 rounded-xs text-[13px] leading-[1.7] text-sand px-4 py-3.5 [&_strong]:block [&_strong]:text-[12px] [&_strong]:font-bold [&_strong]:tracking-[0.08em] [&_strong]:uppercase [&_strong]:text-gold [&_strong]:mb-1">
            <strong>Pas encore réservé</strong>
            Votre table est réservée quand Okuko a répondu sur WhatsApp.
          </p>
          <p className="mt-4.5 pt-4 border-t border-t-white/10 text-[13.5px] leading-[1.7] text-night-muted [&_a]:text-gold [&_a]:font-bold [&_a]:whitespace-nowrap [&_a:hover]:underline [&_a:hover]:underline-offset-4">
            Par téléphone : <a href={`tel:${RESTAURANT.phone}`}>{RESTAURANT.phoneDisplay}</a>.
          </p>
        </div>
      </aside>
    </div>
  );
}
