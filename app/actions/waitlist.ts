"use server";

import { waitlistSchema } from "@/lib/validation/waitlist";
import { supabase } from "@/lib/supabase";
import { resend } from "@/lib/resend";

export type WaitlistResult =
  | { status: "new"; email: string; referralToken: string }
  | { status: "duplicate" }
  | { status: "error"; message: string };

export async function joinWaitlist(input: {
  email: string;
  referralSource?: string;
}): Promise<WaitlistResult> {
  const parsed = waitlistSchema.safeParse(input);
  if (!parsed.success) {
    return { status: "error", message: parsed.error.issues[0].message };
  }

  const { email, referralSource } = parsed.data;
  const referralToken = crypto.randomUUID();

  try {
    const { error: insertError } = await supabase.from("waitlist").insert({
      email: email.toLowerCase(),
      referral_source: referralSource ?? null,
      referral_token: referralToken,
    });

    if (insertError) {
      // Unique constraint violation — email already exists
      if (insertError.code === "23505") {
        return { status: "duplicate" };
      }
      console.error("[waitlist] Supabase insert error:", {
        code: insertError.code,
        message: insertError.message,
        details: insertError.details,
        hint: insertError.hint,
      });
      return {
        status: "error",
        message: "Something went wrong. Please try again.",
      };
    }

    // Send confirmation email (non-blocking — failure does not fail the signup)
    try {
      if (!resend) {
        console.warn("[waitlist] RESEND_API_KEY not set — skipping confirmation email");
      } else await resend.emails.send({
        from: "Rolra <hello@tryrolra.com>",
        to: email,
        subject: "You're on the Rolra waitlist!",
        html: `
          <div style="font-family: sans-serif; max-width: 480px; margin: 0 auto; padding: 24px;">
            <h1 style="font-size: 24px; color: #3b82f6;">Welcome to Rolra!</h1>
            <p style="color: #a3a3a3; line-height: 1.6;">
              You're officially on the waitlist. We'll let you know as soon as
              Rolra is ready for you.
            </p>
            <p style="color: #a3a3a3; line-height: 1.6;">
              In the meantime, share your referral link with friends to move up the list:
            </p>
            <p>
              <a href="https://tryrolra.com?ref=${referralToken}"
                 style="color: #3b82f6; text-decoration: underline;">
                tryrolra.com?ref=${referralToken}
              </a>
            </p>
            <p style="color: #525252; font-size: 12px; margin-top: 32px;">
              — The Rolra Team
            </p>
          </div>
        `,
      });
    } catch (emailError) {
      console.error("Resend email error:", emailError);
    }

    return { status: "new", email, referralToken };
  } catch (error) {
    console.error("[waitlist] Unexpected error:", error);
    return {
      status: "error",
      message: "Something went wrong. Please try again.",
    };
  }
}
