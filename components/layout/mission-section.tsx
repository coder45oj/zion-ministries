import MissionCard from "../common/mission-card";

const MissionSection = () => {
  return (
    <section className="space-y-10">
      <div className="max-w-2xl space-y-4">
        <h2 className="text-3xl leading-tight font-semibold tracking-tight sm:text-4xl lg:text-5xl">
          <span className="font-bold">ZCM</span>{" "}
          <span className="font-light">Story & Mission</span>
        </h2>

        <p className="text-base leading-relaxed text-neutral-600 sm:text-lg">
          Lorem ipsum dolor sit amet consectetur. Leo in sed magna sapien purus
          augue duis. Id imperdiet a tristique quam.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {[...Array(3)].map((_, idx) => (
          <MissionCard key={idx} />
        ))}
      </div>
    </section>
  );
};

export default MissionSection;
