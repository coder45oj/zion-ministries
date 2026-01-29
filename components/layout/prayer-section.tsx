import CustomForm from "../common/custom-form";

const PrayerSection = () => {
  return (
    <section className="space-y-10">
      <div className="mx-auto max-w-2xl space-y-4 text-center">
        <h2 className="text-3xl leading-tight font-semibold tracking-tight sm:text-4xl lg:text-5xl">
          <span className="font-bold">Drop a</span>{" "}
          <span className="font-light">Prayer Request</span>
        </h2>

        <p className="text-base leading-relaxed sm:text-lg">
          Sign up below for the latest news and updates from Zion Covenant
          Ministries
        </p>
      </div>

      <CustomForm />
    </section>
  );
};

export default PrayerSection;
