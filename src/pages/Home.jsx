import { HeroSection } from "../components/HeroSection";
import { OverviewSection } from "../components/OverviewSection";

export const Home = () => {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <HeroSection />
      <OverviewSection />
    </div>
  );
};

