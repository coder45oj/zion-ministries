import ServiceCard from "../common/service-card";

const ServicesSection = () => {
  return (
    <section className="relative overflow-hidden rounded-2xl bg-[#EFEFFFB2] bg-[linear-gradient(2.53deg,rgba(0,0,0,0)_-9.32%,rgba(0,0,0,0.75)_99.17%)] px-6 py-12 text-white sm:px-10 sm:py-16">
      {/* Header */}
      <div className="mx-auto flex max-w-6xl flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <h2 className="text-3xl leading-tight font-semibold tracking-tight sm:text-4xl lg:text-5xl">
          <span className="font-bold">Our</span>{" "}
          <span className="font-light">Services</span>
        </h2>

        <p className="max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
          We gather to worship, grow, and serve together. Each service is
          designed to help you encounter God, build community, and live out your
          faith beyond Sunday.
        </p>
      </div>

      {/* Divider */}
      <div className="mx-auto my-10 h-px max-w-6xl bg-white/15" />

      {/* Cards */}
      <div className="mx-auto grid max-w-6xl gap-6 place-self-center sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
        {[...Array(3)].map((_, idx) => (
          <ServiceCard
            key={idx}
            title="Sunday Special Service"
            date="Sunday"
            time="09:00 WAT"
            image="/images/service.jpg"
          />
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;
