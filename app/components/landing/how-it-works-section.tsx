const steps = [
  {
    number: "01",
    title: "Tell us what you're preparing for",
    description:
      "Share the role, company, and background you're working with. Rolra uses that context to build something specific to you — not a generic template.",
  },
  {
    number: "02",
    title: "Rolra builds a realistic simulation",
    description:
      "We create a practice conversation grounded in research on the company, the role, and how these conversations actually unfold — including the follow-ups and pressure points.",
  },
  {
    number: "03",
    title: "Practice, adjust, and improve",
    description:
      "Go through the conversation, get specific feedback, and repeat until you feel genuinely ready — not just rehearsed.",
  },
];

export function HowItWorksSection() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">
          How Rolra <span className="text-primary">Works</span>
        </h2>
        <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-16">
          Tell Rolra what conversation you&apos;re preparing for, and we build realistic practice around it.
        </p>

        <div className="space-y-12">
          {steps.map((step, i) => (
            <div
              key={step.number}
              className="flex gap-6 items-start"
            >
              <div className="flex-shrink-0 h-12 w-12 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
                <span className="text-primary font-bold text-sm">
                  {step.number}
                </span>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
              {i < steps.length - 1 && (
                <div className="hidden" aria-hidden="true" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
