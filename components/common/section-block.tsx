interface SectionBlockProps {
  title: React.ReactNode;
  children: React.ReactNode;
}

const SectionBlock = ({ title, children }: SectionBlockProps) => {
  return (
    <div
      className="relative rounded-xl bg-[#EFEFFFB2] px-4 py-8 sm:px-6 sm:py-10 md:px-10 md:py-16"
      data-aos="fade-up"
      data-aos-duration="800"
    >
      {/* Section title */}
      <h2 className="mb-6 text-2xl font-semibold tracking-tight sm:absolute sm:-top-8 sm:mb-0 sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl">
        {title}
      </h2>

      {/* Content */}
      <>{children}</>
    </div>
  );
};

export default SectionBlock;
