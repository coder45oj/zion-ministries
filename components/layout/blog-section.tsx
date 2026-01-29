import Link from "next/link";
import Card from "../common/card";
import { Button } from "../ui/button";
import { ArrowRight } from "lucide-react";

const BlogSection = () => {
  return (
    <section className="space-y-10">
      <div className="max-w-2xl space-y-4">
        <h2 className="text-3xl leading-tight font-semibold tracking-tight sm:text-4xl lg:text-5xl">
          <span className="font-bold">Our</span>{" "}
          <span className="font-light">Blog & Devotional</span>
        </h2>

        <p className="text-base leading-relaxed sm:text-lg">
          Lorem ipsum dolor sit amet consectetur. Leo in sed magna sapien purus
          augue duis. Id imperdiet a tristique quam.
        </p>
      </div>

      <div className="grid gap-5 place-self-center sm:grid-cols-2 lg:grid-cols-3">
        {[...Array(6)].map((_, idx) => (
          <Card
            key={idx}
            blog
            imageUrl="/images/blog.jpg"
            title="Learning the ways of God"
            description=" It is the platform where we help and support the participants with basically education, empowerment and health support initiatives."
          />
        ))}
      </div>

      <div className="flex items-center justify-center">
        <Button
          asChild
          size="lg"
          className="max-w-min cursor-pointer rounded-full bg-[#302E8F]! px-6 py-3 text-sm transition hover:opacity-90 sm:text-base"
        >
          <Link href="/contact-us">
            View More
            <ArrowRight />
          </Link>
        </Button>
      </div>
    </section>
  );
};

export default BlogSection;
