import Card from "../common/card";

const MissionSection = () => {
  return (
    <section className="space-y-8 sm:space-y-10">
      <div
        className="max-w-2xl space-y-3 sm:space-y-4"
        data-aos="fade-up"
        data-aos-duration="800"
      >
        <h2 className="text-2xl leading-tight font-semibold tracking-tight sm:text-3xl md:text-4xl lg:text-5xl">
          <span className="font-bold">ZCM</span>{" "}
          <span className="font-light">Story & Mission</span>
        </h2>

        <p className="text-sm leading-relaxed sm:text-base sm:leading-relaxed md:text-lg">
          Lorem ipsum dolor sit amet consectetur. Leo in sed magna sapien purus
          augue duis. Id imperdiet a tristique quam.
        </p>
      </div>

      <div className="grid gap-5 place-self-center sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-8">
        {[...Array(3)].map((_, idx) => (
          <div
            key={idx}
            data-aos="fade-up"
            data-aos-delay={idx * 100}
            data-aos-duration="600"
          >
            <Card />
          </div>
        ))}
      </div>
    </section>
  );
};

export default MissionSection;
