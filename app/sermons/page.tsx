import Image from "next/image";

export default function SermonsPage() {
  return (
    <section className="container mx-auto px-4 sm:px-6">
      <h2
        className="text-2xl leading-tight font-semibold tracking-tight sm:text-3xl md:text-4xl lg:text-5xl"
        data-aos="fade-up"
        data-aos-duration="800"
      >
        <span className="font-bold">Our</span>{" "}
        <span className="font-light">Sermons</span>
      </h2>

      <div className="mt-8 grid gap-5 place-self-center sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-8">
        {[...Array(8)].map((_, idx) => (
          <div
            key={idx}
            className="relative h-65 min-w-55 overflow-hidden rounded-2xl bg-neutral-100 sm:min-w-65 lg:min-w-70"
            data-aos="fade-up"
            data-aos-delay={idx * 100}
            data-aos-duration="600"
          >
            <Image
              src={"/images/sermon.jpg"}
              alt="sermon"
              fill
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
