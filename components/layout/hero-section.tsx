import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const HeroSection = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden rounded-xl">
      {/* Video */}
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src="/videos/zcm.mp4"
        autoPlay
        loop
        muted
        playsInline
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(270deg,rgba(0,0,0,0)_36.5%,rgba(0,0,0,0.75)_62.09%)]" />

      {/* Content */}
      <div className="relative z-20 flex h-full max-w-4xl flex-col justify-center px-4 text-white sm:px-8 md:px-12 lg:px-16">
        <h1 className="text-3xl leading-tight font-bold sm:text-4xl md:text-5xl lg:text-6xl">
          For God.
          <br />
          For People.
          <br />
          For the City.
          <br />
          For the World.
        </h1>
        <p className="mt-4 max-w-lg text-base leading-relaxed text-white/80 sm:text-lg sm:leading-relaxed md:text-xl">
          Lorem ipsum dolor sit amet consectetur. Leo in sed magna sapien purus
          augue duis...
        </p>
        <div className="mt-5 sm:mt-6">
          <Button
            asChild
            size="lg"
            className="cursor-pointer rounded-full bg-[#302E8F]! px-6 py-3 text-sm transition hover:opacity-90 sm:text-base"
          >
            <Link href="/contact-us">
              Visit Us
              <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

<Button
  asChild
  size="lg"
  className="inline-flex items-center gap-2 rounded-full bg-[#302E8F]! px-6 py-3 text-sm transition hover:opacity-90 sm:text-base"
>
  <Link href="/about-us">
    Read More
    <ArrowRight className="h-4 w-4" />
  </Link>
</Button>;

export default HeroSection;
