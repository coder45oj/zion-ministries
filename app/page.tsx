import BlogSection from "@/components/layout/blog-section";
import GivingSection from "@/components/layout/giving-section";
import HeroSection from "@/components/layout/hero-section";
import LeadershipSection from "@/components/layout/leadership-section";
import MissionSection from "@/components/layout/mission-section";
import PrayerSection from "@/components/layout/prayer-section";
import SermonSection from "@/components/layout/sermon-section";
import ServicesSection from "@/components/layout/services-section";

export default function Home() {
  return (
    // <div className="mx-auto space-y-24 xl:max-w-7xl 2xl:max-w-screen-2xl">
    <section className="space-y-24">
      <HeroSection />
      <div className="container mx-auto space-y-24">
        <MissionSection />
        <LeadershipSection />
        <BlogSection />
        <ServicesSection />
        <SermonSection />
        <GivingSection />
        <PrayerSection />
      </div>
    </section>
  );
}
