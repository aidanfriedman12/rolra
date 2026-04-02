import { Bot, MessageSquare, TrendingUp } from "lucide-react";

const features = [
  {
    icon: Bot,
    title: "AI-Powered Roleplay",
    description:
      "Practice with an AI interviewer that adapts to your role, industry, and experience level. Every session feels real.",
  },
  {
    icon: MessageSquare,
    title: "Instant, Actionable Feedback",
    description:
      "Get detailed feedback on your answers immediately. Know exactly what to improve before your actual interview.",
  },
  {
    icon: TrendingUp,
    title: "Track Your Progress",
    description:
      "See how you improve over time with performance insights. Build real confidence backed by data.",
  },
];

export function SolutionSection() {
  return (
    <section className="py-24 px-6 bg-card/50">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">
          Meet <span className="text-primary">Rolra</span>
        </h2>
        <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-16">
          Your AI interview coach that&apos;s always available, endlessly
          patient, and brutally honest.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-lg border border-border bg-background p-6"
            >
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
