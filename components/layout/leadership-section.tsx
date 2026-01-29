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
      <div className="grid items-center gap-10 sm:gap-16 lg:grid-cols-2">
        {/* Image */}
        <div className="relative h-64 w-full sm:h-80 lg:order-2 lg:h-80">
          <Image
            src="/images/leadership.png"
            alt="Leadership"
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Text */}
        <div className="order-2 lg:order-1">
          <p className="mb-2 text-xs tracking-wide text-[#231F2080] uppercase sm:text-sm">
            Global Pastor
          </p>

          <h3 className="text-xl font-semibold sm:text-2xl">
            Pastor John & Bridget
          </h3>

          <p className="mt-4 mb-6 line-clamp-6 text-sm leading-relaxed text-[#231F20]/80 sm:line-clamp-8 sm:text-base">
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
    </SectionBlock>
  );
};

export default LeadershipSection;
