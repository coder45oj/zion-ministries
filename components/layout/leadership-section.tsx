import Link from "next/link";
import { Button } from "../ui/button";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import SectionBlock from "../common/section-block";

const LeadershipSection = () => {
  return (
    <SectionBlock
      title={
        <>
          <span className="font-bold">Our</span>{" "}
          <span className="font-light">Leadership</span>
        </>
      }
    >
      {/* Content */}
      <div className="grid items-center gap-8 sm:gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Image */}
        <div
          className="relative h-64 w-full overflow-hidden rounded-lg sm:h-80 lg:order-2 lg:h-80"
          data-aos="fade-left"
          data-aos-duration="800"
        >
          <Image
            src="/images/leadership.png"
            alt="Leadership"
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Text */}
        <div
          className="order-2 space-y-4 lg:order-1"
          data-aos="fade-right"
          data-aos-duration="800"
        >
          <p className="text-xs tracking-wide text-[#231F2080] uppercase sm:text-sm">
            Global Pastor
          </p>

          <h3 className="text-lg font-semibold sm:text-xl md:text-2xl">
            Pastor John & Bridget
          </h3>

          <p className="line-clamp-6 text-sm leading-relaxed text-[#231F20]/80 sm:line-clamp-8 sm:text-base sm:leading-relaxed">
            Lorem ipsum dolor sit amet consectetur. Leo in sed magna sapien
            purus augue duis. Id imperdiet a tristique quam ultrices tiLorem
            ipsum dolor sit amet consectetur. Leo in sed magna sapien purus
            augue duis. Id imperdiet a tristique q.Lorem ipsum dolor sit amet
            consectetur. Leo in sed magna sapien purus augue duis. Id imperdiet
            a tristique quam ultrices tiLorem ipsum dolor sit amet consectetur.
            Leo in sed magna sapien purus augue duis. Id imperdiet a tristique
            q.Lorem ipsum dolor sit amet consectetur. Leo in sed magna sapien
            purus augue d.
          </p>

          <div className="pt-2">
            <Button
              asChild
              size="lg"
              className="inline-flex items-center gap-2 rounded-full bg-[#302E8F]! px-6 py-3 text-sm transition hover:opacity-90 sm:text-base"
            >
              <Link href="/about-us">
                Read More
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </SectionBlock>
  );
};

export default LeadershipSection;
