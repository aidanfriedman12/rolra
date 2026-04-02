import { HeroSection } from "./components/landing/hero-section";
import { ProblemSection } from "./components/landing/problem-section";
import { SolutionSection } from "./components/landing/solution-section";
import { HowItWorksSection } from "./components/landing/how-it-works-section";
import { SocialProofSection } from "./components/landing/social-proof-section";
import { FinalCtaSection } from "./components/landing/final-cta-section";
import { Footer } from "./components/landing/footer";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <HowItWorksSection />
      <SocialProofSection />
      <FinalCtaSection />
      <Footer />
    </main>
  );
}
