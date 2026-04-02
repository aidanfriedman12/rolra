import { WaitlistForm } from "./waitlist-form";

export function FinalCtaSection() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">
          Get early access <span className="text-primary">to Rolra.</span>
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto mb-10">
          Be first to try Rolra and get ready for interviews and other important conversations before they happen.
        </p>

        <WaitlistForm />

        <p className="mt-4 text-sm text-muted-foreground">
          Free to join. We&apos;ll let you know when early access opens.
        </p>
      </div>
    </section>
  );
}
