import { AlertTriangle, HelpCircle, Users } from "lucide-react";

const problems = [
  {
    icon: AlertTriangle,
    title: "Generic advice, generic results",
    description:
      "You study a list of 50 common questions, none of which come up. The prep wasn't wrong — it just wasn't built for that company, that role, or you.",
  },
  {
    icon: HelpCircle,
    title: "You don't know what to expect",
    description:
      "You've never heard the interviewer's voice, their follow-ups, or how fast the conversation moves. Reading about it isn't the same as doing it.",
  },
  {
    icon: Users,
    title: "Real practice is hard to get",
    description:
      "Your friend will do a mock interview once, maybe. A career coach costs $200 an hour. Neither is available at 11pm the night before.",
  },
];

export function ProblemSection() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">
          Most interview prep leaves you <span className="text-primary">guessing</span>
        </h2>
        <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-16">
          Generic question lists and one-size-fits-all mock interviews don&apos;t prepare you for the actual company, role, and pressure of the real conversation.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {problems.map((problem) => (
            <div
              key={problem.title}
              className="rounded-lg border border-border bg-card p-6"
            >
              <problem.icon className="h-8 w-8 text-primary mb-4" />
              <h3 className="text-lg font-semibold mb-2">{problem.title}</h3>
              <p className="text-muted-foreground text-sm">
                {problem.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
