import HeroSection from "@/components/layout/hero-section";
import MissionSection from "@/components/layout/mission-section";

export default function Home() {
  return (
    <div className="space-y-24">
      <HeroSection />
      <div className="mx-auto xl:max-w-7xl 2xl:max-w-screen-2xl">
        <MissionSection />
      </div>
    </div>
  );
}
