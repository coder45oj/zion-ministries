import Card from "@/components/common/card";

export default function BlogsPage() {
  return (
    <section className="container mx-auto px-4 sm:px-6">
      <h2
        className="text-2xl leading-tight font-semibold tracking-tight sm:text-3xl md:text-4xl lg:text-5xl"
        data-aos="fade-up"
        data-aos-duration="800"
      >
        <span className="font-bold">Our</span>{" "}
        <span className="font-light">Blogs & Devotional</span>
      </h2>

      <div className="mt-8 grid gap-5 place-self-center sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-8">
        {[...Array(6)].map((_, idx) => (
          <div
            key={idx}
            data-aos="fade-up"
            data-aos-delay={idx * 100}
            data-aos-duration="600"
          >
            <Card
              blog
              imageUrl="/images/blog.jpg"
              title="Learning the ways of God"
              description=" It is the platform where we help and support the participants with basically education, empowerment and health support initiatives."
            />
          </div>
        ))}
      </div>
    </section>
  );
}
