import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

export default function GivePage() {
  return (
    <div className="container mx-auto space-y-12 px-4 sm:space-y-16 sm:px-6 lg:space-y-24">
      {/* Hero section */}
      <section className="grid gap-8 py-4 sm:gap-12 sm:py-6 md:grid-cols-2 md:gap-16">
        <div
          className="relative z-20 flex h-full max-w-4xl flex-col justify-center text-[#0E1216]"
          data-aos="fade-right"
          data-aos-duration="800"
        >
          <h1 className="text-3xl leading-tight font-bold sm:text-4xl md:text-5xl lg:text-6xl">
            Heartbeat
          </h1>
          <h2 className="font-mono text-xl leading-tight font-normal sm:text-2xl md:text-3xl lg:text-4xl">
            of Generosity
          </h2>

          <p className="my-4 max-w-lg text-sm leading-relaxed sm:text-base sm:leading-relaxed">
            God is moving in powerful ways in our midst. Thank you for being a
            part of all that He is doing in and through our House in these days.
          </p>

          <div>
            <Button
              asChild
              size="lg"
              className="cursor-pointer rounded-full bg-[#302E8F]! px-6 py-3 text-sm transition hover:opacity-90 sm:text-base"
            >
              <span>
                Give
                <ArrowRight />
              </span>
            </Button>
          </div>
        </div>

        <div
          className="relative h-80 w-full md:h-112"
          data-aos="fade-left"
          data-aos-duration="800"
        >
          <Image
            src="/images/giving.png"
            alt="giving"
            fill
            className="rounded-xl object-cover"
          />
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-8 sm:gap-12 lg:grid-cols-[45%_55%] lg:gap-16">
        <h2
          className="text-2xl font-semibold tracking-tight sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl"
          data-aos="fade-right"
          data-aos-duration="800"
        >
          <span className="font-bold">Why</span>{" "}
          <span className="font-light">Giving?</span>
        </h2>

        <p
          className="text-sm leading-relaxed text-[#0E1216]/80 sm:text-base sm:leading-relaxed"
          data-aos="fade-left"
          data-aos-duration="800"
        >
          Lorem ipsum dolor sit amet consectetur. Nunc egestas aliquet lobortis
          turpis. Aliquet tristique in elementum sagittis leo nunc duis. At et
          ac tortor felis. Ipsum at ut sagittis blandit curabitur augue. Et
          ligula et orci in nunc. Nunc mollis ornare mauris fringilla consequat
          amet posuere velit. Orci tortor platea pharetra sed pulvinar sed ut
          pulvinar id. Quis at mattis vulputate fames a sapien posuere cras. Nec
          ullamcorper massa quam nisl aenean tortor.
        </p>
      </section>
    </div>
  );
}
