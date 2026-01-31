import Image from "next/image";

export default function BlogDetailsPage() {
  return (
    <section className="container mx-auto space-y-14">
      <div className="relative h-100 w-full overflow-hidden">
        <Image
          src="/images/blog.jpg"
          alt="Blog cover"
          fill
          className="object-cover"
          priority
        />
      </div>

      <div className="space-y-6">
        <h1 className="text-2xl leading-snug font-semibold tracking-tight text-[#1B1B1F] sm:text-3xl lg:text-4xl">
          Lorem ipsum dolor sit amet consectetur.
        </h1>

        <p className="text-base leading-relaxed text-[#1B1B1F]/80 sm:text-lg">
          Lorem ipsum dolor sit amet consectetur. Leo in sed magna sapien purus
          augue duis. Id imperdiet a tristique quam ultrices tiLorem ipsum dolor
          sit amet consectetur. Leo in sed magna sapien purus augue duis. Id
          imperdiet a tristique q.Lorem ipsum dolor sit amet consectetur. Leo in
          sed magna sapien purus augue duis. Id imperdiet a tristique quam
          ultrices tiLorem ipsum dolor sit amet consectetur. Leo in sed magna
          sapien purus augue duis. Id imperdiet a tristique q.Lorem ipsum dolor
          sit amet consectetur. Leo in sed magna sapien purus augue d.Lorem
          ipsum dolor sit amet consectetur. Leo in sed magna sapien purus augue
          duis. Id imperdiet a tristique quam ultrices ti. Lorem ipsum dolor sit
          amet consectetur. Leo in sed magna sapien purus augue duis.
        </p>
      </div>
    </section>
  );
}
