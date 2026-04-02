import { Resend } from "resend";

// Intentionally null-safe: email sending is non-blocking.
// A missing key logs a warning at send time rather than crashing module load.
export const resend = process.env.RESEND_API_KEY
  ? new Resend(process.env.RESEND_API_KEY)
  : null;
