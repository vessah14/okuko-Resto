import type { ComponentProps, ReactNode } from "react";

type FieldProps = ComponentProps<"input"> & {
  as?: "input" | "select" | "textarea";
  id: string;
  label: string;
  rows?: number;
  hint?: ReactNode;
  error?: string;
};

/** Champ de formulaire : libellé, contrôle (`as` : input, select ou textarea), aide et erreur. */
export default function Field({ as = "input", id, label, required, className = "", hint, error, ...props }: FieldProps) {
  const Control = as as "input"; // les trois contrôles partagent les attributs utilisés ici
  return (
    <div className={`field ${className}`.trim()}>
      <label htmlFor={id}>{label}{required && <> <span className="req" aria-hidden="true">*</span></>}</label>
      <Control
        id={id}
        required={required}
        className={as}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `err-${id}` : undefined}
        {...props}
      />
      {hint}
      <p className="field-error" id={`err-${id}`} aria-live="polite">{error}</p>
    </div>
  );
}
