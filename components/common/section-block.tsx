interface SectionBlockProps {
  title: React.ReactNode;
  children: React.ReactNode;
}

const SectionBlock = ({ title, children }: SectionBlockProps) => {
  return (
    <div className="relative rounded-xl bg-[#EFEFFFB2] px-6 py-10 sm:px-10 sm:py-16">
      {/* Section title */}
      <h2 className="mb-8 text-3xl font-semibold tracking-tight sm:absolute sm:-top-8 sm:mb-0 sm:text-5xl lg:text-6xl">
        {title}
      </h2>

      {/* Content */}
      <>{children}</>
    </div>
  );
};

export default SectionBlock;
