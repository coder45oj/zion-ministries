import Link from "next/link";
import { Button } from "../ui/button";
import { ArrowRight } from "lucide-react";
import MediaCarousel from "../common/media-carousel";

const items = [
  {
    id: "1",
    image: "/images/sermon.jpg",
    alt: "365 Devotions",
  },
  {
    id: "2",
    image: "/images/sermon.jpg",
  },
  {
    id: "3",
    image: "/images/sermon.jpg",
  },
  {
    id: "4",
    image: "/images/sermon.jpg",
  },
  {
    id: "5",
    image: "/images/sermon.jpg",
  },
];

const SermonSection = () => {
  return (
    <section className="space-y-8 sm:space-y-10">
      <div
        className="flex flex-wrap items-center justify-between gap-4 sm:gap-5"
        data-aos="fade-up"
        data-aos-duration="800"
      >
        <h2 className="text-2xl leading-tight font-semibold tracking-tight sm:text-3xl md:text-4xl lg:text-5xl">
          <span className="font-bold">Our</span>{" "}
          <span className="font-light">Sermons</span>
        </h2>

        <Button
          asChild
          size="lg"
          className="inline-flex items-center gap-2 rounded-full bg-[#302E8F]! px-6 py-3 text-sm transition hover:opacity-90 sm:text-base"
        >
          <Link href="/sermons">
            View More
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>

      <div data-aos="fade-up" data-aos-delay="200" data-aos-duration="800">
        <MediaCarousel items={items} />
      </div>
    </section>
  );
};

export default SermonSection;
