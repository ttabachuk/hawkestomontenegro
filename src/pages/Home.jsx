import { HeroSection } from "../components/HeroSection";
import { AboutSection } from "../components/AboutSection";
import { OverviewSection } from "../components/OverviewSection";
import { Link } from "react-router-dom";

export const Home = () => {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <HeroSection />
      <OverviewSection />
    </div>
  );
};

