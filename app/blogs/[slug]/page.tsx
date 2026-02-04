import Image from "next/image";

export default function BlogDetailsPage() {
  return (
    <section className="container mx-auto space-y-8 px-4 sm:space-y-10 sm:px-6 md:space-y-14 xl:max-w-4xl 2xl:max-w-screen-2xl">
      <div
        className="relative h-64 w-full overflow-hidden rounded-lg sm:h-80 md:h-100"
        data-aos="fade-up"
        data-aos-duration="800"
      >
        <Image
          src="/images/blog.jpg"
          alt="Blog cover"
          fill
          className="object-cover"
          priority
        />
      </div>

      <div
        className="space-y-5 sm:space-y-6"
        data-aos="fade-up"
        data-aos-delay="200"
        data-aos-duration="800"
      >
        <h1 className="text-xl leading-snug font-semibold tracking-tight text-[#1B1B1F] sm:text-2xl md:text-3xl lg:text-4xl">
          Lorem ipsum dolor sit amet consectetur.
        </h1>

        <p className="text-sm leading-relaxed text-[#1B1B1F]/80 sm:text-base sm:leading-relaxed md:text-lg">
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
