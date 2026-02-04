import CustomForm from "../common/custom-form";

const PrayerSection = () => {
  return (
    <section className="space-y-8 sm:space-y-10">
      <div className="mx-auto max-w-2xl space-y-3 text-center sm:space-y-4">
        <h2 className="text-2xl leading-tight font-semibold tracking-tight sm:text-3xl md:text-4xl lg:text-5xl">
          <span className="font-bold">Drop a</span>{" "}
          <span className="font-light">Prayer Request</span>
        </h2>

        <p className="text-sm leading-relaxed sm:text-base sm:leading-relaxed md:text-lg">
          Sign up below for the latest news and updates from Zion Covenant
          Ministries
        </p>
      </div>

      <CustomForm />
    </section>
  );
};

export default PrayerSection;
