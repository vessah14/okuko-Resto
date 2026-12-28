import type { ReactNode } from "react";

export type FeedbackState = { type?: "error" | "success"; text?: string };

export default function Feedback({ type, children }: { type?: FeedbackState["type"]; children: ReactNode }) {
  return <p className={`form-feedback${type ? ` form-feedback--${type}` : ""}`} role="status" aria-live="polite">{children}</p>;
}
