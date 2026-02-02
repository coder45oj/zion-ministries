import SectionBlock from "@/components/common/section-block";
import Image from "next/image";

export default function EventsPage() {
  return (
    <div className="container mx-auto space-y-24">
      {/* Hero section */}
      <section className="grid gap-16 py-5 md:grid-cols-2">
        <div className="relative z-20 flex h-full max-w-4xl flex-col justify-center pl-4 text-[#0E1216]">
          <h1 className="text-4xl leading-tight font-bold md:text-6xl">
            Upcoming
          </h1>
          <h2 className="font-mono text-2xl leading-tight font-normal md:text-4xl">
            at Zion Covenant Ministries
          </h2>

          <p className="my-4 max-w-lg text-sm md:text-base">
            See what&apos;s coming up at our locations in Atlanta and Washington
            DC. Filter the list below to see what&apos;s happening near you!
          </p>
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

      <section>
        <SectionBlock
          title={
            <>
              <span className="font-bold">Find</span>{" "}
              <span className="font-light">The Next Event</span>
            </>
          }
        >
          <div className="grid gap-6 md:grid-cols-2 lg:gap-10"></div>
        </SectionBlock>
      </section>
    </div>
  );
}
