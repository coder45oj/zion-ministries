import Image from "next/image";
import { Button } from "../ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const GivingSection = () => {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-8 sm:gap-12 lg:grid-cols-[45%_55%] lg:gap-16">
      {/* Image */}
      <div
        className="relative h-64 w-full overflow-hidden rounded-xl sm:h-80 sm:rounded-2xl lg:h-105"
        data-aos="fade-right"
        data-aos-duration="800"
      >
        <Image
          src="/images/giving.png"
          alt="Our Giving"
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Content */}
      <div
        className="max-w-xl space-y-4"
        data-aos="fade-left"
        data-aos-duration="800"
      >
        <h2 className="text-2xl leading-tight font-semibold tracking-tight sm:text-3xl md:text-4xl lg:text-5xl">
          <span className="font-bold">Our</span>{" "}
          <span className="font-light">Giving</span>
        </h2>

        <p className="text-sm leading-relaxed text-[#231F20]/80 sm:text-base sm:leading-relaxed">
          We believe Jesus is a giver and not a taker. Not only has He given us
          life and breath, but by His death and resurrection, He defeated the
          sin that would rob us of both.
          <br />
          <br />
          Giving is worship—and our worship is a response to the extravagant
          grace and glory of God.
        </p>

        <div className="pt-2">
          <Button
            asChild
            className="inline-flex gap-2 rounded-full bg-[#302E8F]! px-8 py-6 text-sm transition hover:opacity-90 sm:text-base"
          >
            <Link href="/give">
              Give Now
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default GivingSection;
