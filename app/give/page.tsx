import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

export default function GivePage() {
  return (
    <div className="container mx-auto space-y-24">
      {/* Hero section */}
      <section className="grid gap-16 py-5 md:grid-cols-2">
        <div className="relative z-20 flex h-full max-w-4xl flex-col justify-center pl-4 text-[#0E1216]">
          <h1 className="text-4xl leading-tight font-bold md:text-6xl">
            Heartbeat
          </h1>
          <h2 className="font-mono text-2xl leading-tight font-normal md:text-4xl">
            of Generosity
          </h2>

          <p className="my-4 max-w-lg text-sm md:text-base">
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

        <div className="relative h-80 w-full md:h-112">
          <Image
            src="/images/giving.png"
            alt="giving"
            fill
            className="rounded-xl object-cover"
          />
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-x-12 px-4 sm:gap-x-16 lg:grid-cols-[45%_55%]">
        <h2 className="mb-4 text-3xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
          <span className="font-bold">Why</span>{" "}
          <span className="font-light">Giving?</span>
        </h2>

        <p className="text-sm leading-relaxed text-[#0E1216]/80 sm:text-base">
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
