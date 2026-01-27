import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const HeroSection = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden rounded-xl">
      {/* Video */}
      <Image
        src="/videos/zm.gif"
        alt="video background"
        fill
        unoptimized
        quality={100}
        loading="eager"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(270deg,rgba(0,0,0,0)_36.5%,rgba(0,0,0,0.75)_62.09%)]" />

      {/* Content */}
      <div className="relative z-20 flex h-full max-w-4xl flex-col justify-center pl-4 text-white sm:pl-12 md:pl-16">
        <h1 className="text-4xl leading-tight font-bold md:text-6xl">
          For God.
          <br />
          For People.
          <br />
          For the City.
          <br />
          For the World.
        </h1>
        <p className="mt-4 max-w-lg text-lg text-white/80 md:text-xl">
          Lorem ipsum dolor sit amet consectetur. Leo in sed magna sapien purus
          augue duis...
        </p>
        <Button
          asChild
          size="lg"
          className="mt-6 max-w-min cursor-pointer rounded-full bg-[#302E8F]! px-6 py-3 transition"
        >
          <Link href="/contact-us">
            Visit Us
            <ArrowRight />
          </Link>
        </Button>
      </div>
    </section>
  );
};

export default HeroSection;
