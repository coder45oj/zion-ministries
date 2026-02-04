import ServiceCard from "../common/service-card";

const ServicesSection = () => {
  return (
    <section className="relative overflow-hidden rounded-xl bg-[#EFEFFFB2] bg-[linear-gradient(2.53deg,rgba(0,0,0,0)_-9.32%,rgba(0,0,0,0.75)_99.17%)] px-4 py-10 text-white sm:rounded-2xl sm:px-6 sm:py-12 md:px-10 md:py-16">
      {/* Header */}
      <div
        className="mx-auto flex max-w-6xl flex-col gap-5 sm:gap-6 lg:flex-row lg:items-center lg:justify-between"
        data-aos="fade-up"
        data-aos-duration="800"
      >
        <h2 className="text-2xl leading-tight font-semibold tracking-tight sm:text-3xl md:text-4xl lg:text-5xl">
          <span className="font-bold">Our</span>{" "}
          <span className="font-light">Services</span>
        </h2>

        <p className="max-w-xl text-sm leading-relaxed text-white/80 sm:text-base sm:leading-relaxed">
          We gather to worship, grow, and serve together. Each service is
          designed to help you encounter God, build community, and live out your
          faith beyond Sunday.
        </p>
      </div>

      {/* Divider */}
      <div
        className="mx-auto my-8 h-px max-w-6xl bg-white/15 sm:my-10"
        data-aos="fade-up"
        data-aos-delay="200"
        data-aos-duration="600"
      />

      {/* Cards */}
      <div className="mx-auto grid max-w-6xl gap-5 place-self-center sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-8">
        {[...Array(3)].map((_, idx) => (
          <div
            key={idx}
            data-aos="fade-up"
            data-aos-delay={300 + idx * 100}
            data-aos-duration="600"
          >
            <ServiceCard
              title="Sunday Special Service"
              date="Sunday"
              time="09:00 WAT"
              image="/images/service.jpg"
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;
