import Image from "next/image";

export default function SermonsPage() {
  return (
    <section className="container mx-auto">
      <h2 className="text-3xl leading-tight font-semibold tracking-tight sm:text-4xl lg:text-5xl">
        <span className="font-bold">Our</span>{" "}
        <span className="font-light">Sermons</span>
      </h2>

      <div className="mt-10 grid gap-5 place-self-center sm:grid-cols-2 lg:grid-cols-3">
        {[...Array(8)].map((_, idx) => (
          <div
            key={idx}
            className="relative h-65 min-w-55 overflow-hidden rounded-2xl bg-neutral-100 sm:min-w-65 lg:min-w-70"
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
