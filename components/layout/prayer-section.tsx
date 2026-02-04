import CustomForm from "../common/custom-form";

const PrayerSection = () => {
  return (
    <section className="space-y-8 sm:space-y-10">
      <div
        className="mx-auto max-w-2xl space-y-3 text-center sm:space-y-4"
        data-aos="fade-up"
        data-aos-duration="800"
      >
        <h2 className="text-2xl leading-tight font-semibold tracking-tight sm:text-3xl md:text-4xl lg:text-5xl">
          <span className="font-bold">Drop a</span>{" "}
          <span className="font-light">Prayer Request</span>
        </h2>

        <p className="text-sm leading-relaxed sm:text-base sm:leading-relaxed md:text-lg">
          Sign up below for the latest news and updates from Zion Covenant
          Ministries
        </p>
      </div>

      <div data-aos="fade-up" data-aos-delay="200" data-aos-duration="800">
        <CustomForm />
      </div>
    </section>
  );
};

export default PrayerSection;
