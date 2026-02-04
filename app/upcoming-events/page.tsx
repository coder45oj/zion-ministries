import EventCard from "@/components/common/event-card";
import SectionBlock from "@/components/common/section-block";
import { Input } from "@/components/ui/input";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function EventsPage() {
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
            Upcoming
          </h1>
          <h2 className="font-mono text-xl leading-tight font-normal sm:text-2xl md:text-3xl lg:text-4xl">
            at Zion Covenant Ministries
          </h2>

          <p className="my-4 max-w-lg text-sm leading-relaxed sm:text-base sm:leading-relaxed">
            See what&apos;s coming up at our locations in Atlanta and Washington
            DC. Filter the list below to see what&apos;s happening near you!
          </p>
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

      <section>
        <SectionBlock
          title={
            <>
              <span className="font-bold">Find</span>{" "}
              <span className="font-light">The Next Event</span>
            </>
          }
        >
          <div className="grid gap-6 sm:gap-8 lg:grid-cols-[280px_1fr] lg:gap-8">
            <div
              className="space-y-5 sm:space-y-6"
              data-aos="fade-right"
              data-aos-duration="800"
            >
              <div>
                <h3 className="mb-3 text-xs font-medium tracking-wide sm:text-sm">
                  Search
                </h3>
                <Input
                  name="search"
                  type="text"
                  placeholder="KEYWORD"
                  className="max-w-sm rounded-sm border-0 bg-white shadow-none ring-0!"
                />
              </div>

              <div>
                <h3 className="mb-3 text-xs font-medium tracking-wide sm:text-sm">
                  Filter By
                </h3>
                <div className="space-y-3">
                  <Select>
                    <SelectTrigger className="w-full rounded-sm border-0 bg-white px-3 py-1 shadow-none ring-0!">
                      <SelectValue placeholder="City" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="atlanta">Atlanta</SelectItem>
                      <SelectItem value="dc">Washington DC</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select>
                    <SelectTrigger className="w-full rounded-sm border-0 bg-white px-3 py-1 shadow-none ring-0!">
                      <SelectValue placeholder="Location" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="downtown">Downtown</SelectItem>
                      <SelectItem value="midtown">Midtown</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select>
                    <SelectTrigger className="w-full rounded-sm border-0 bg-white px-3 py-1 shadow-none ring-0!">
                      <SelectValue placeholder="Ministry" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="worship">Worship</SelectItem>
                      <SelectItem value="outreach">Outreach</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            <div data-aos="fade-left" data-aos-duration="800">
              <div>
                {[...Array(10)].map((_, idx) => (
                  <div
                    key={idx}
                    data-aos="fade-up"
                    data-aos-delay={idx * 50}
                    data-aos-duration="400"
                  >
                    <EventCard />
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between">
                <button
                  type="button"
                  className="cursor-pointer rounded-full p-2 transition-colors duration-300 hover:bg-gray-200"
                >
                  <ArrowLeft />
                </button>
                <button
                  type="button"
                  className="cursor-pointer rounded-full p-2 transition-colors duration-300 hover:bg-gray-200"
                >
                  <ArrowRight />
                </button>
              </div>
            </div>
          </div>
        </SectionBlock>
      </section>
    </div>
  );
}
