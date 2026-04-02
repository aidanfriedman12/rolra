export function SocialProofSection() {
  return (
    <section className="py-24 px-6 bg-card/50">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">
          Join the <span className="text-primary">Movement</span>
        </h2>
        <p className="text-muted-foreground max-w-2xl mx-auto mb-12">
          Hundreds of job seekers are already on the waitlist. Here&apos;s what
          early supporters are saying.
        </p>

        <div className="grid sm:grid-cols-3 gap-6">
          {[
            {
              quote:
                "Finally — interview practice that actually feels like a real interview. Can't wait for this to launch.",
              name: "Early Supporter",
              role: "Software Engineer",
            },
            {
              quote:
                "I've spent thousands on interview coaching. If Rolra delivers on the promise, it's a game changer.",
              name: "Early Supporter",
              role: "Product Manager",
            },
            {
              quote:
                "The idea of practicing on my own schedule with AI feedback is exactly what I need right now.",
              name: "Early Supporter",
              role: "Recent Graduate",
            },
          ].map((testimonial, i) => (
            <div
              key={i}
              className="rounded-lg border border-border bg-background p-6 text-left"
            >
              <p className="text-sm text-muted-foreground mb-4 italic">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
              <div>
                <p className="text-sm font-medium">{testimonial.name}</p>
                <p className="text-xs text-muted-foreground">
                  {testimonial.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
