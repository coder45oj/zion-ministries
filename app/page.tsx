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
    <section className="space-y-16 px-4 sm:space-y-20 sm:px-6 lg:space-y-24">
      <HeroSection />
      <div className="container mx-auto space-y-16 sm:space-y-20 lg:space-y-24">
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
