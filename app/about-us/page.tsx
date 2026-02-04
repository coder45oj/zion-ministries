import MissionBlock from "@/components/common/mission-block";
import SectionBlock from "@/components/common/section-block";
import ServiceCard from "@/components/common/service-card";
import Image from "next/image";
import MinistriesAccordion from "@/components/common/ministries-accordion";

export default function About() {
  return (
    <div className="container mx-auto space-y-12 px-4 sm:space-y-16 sm:px-6 lg:space-y-24">
      {/* Hero section */}
      <section className="grid gap-8 py-4 sm:gap-12 sm:py-6 md:grid-cols-2 md:gap-16">
        <div
          className="relative z-20 flex h-full max-w-4xl flex-col justify-center text-[#0E1216]"
          data-aos="fade-right"
          data-aos-duration="800"
        >
          <h1 className="text-3xl leading-tight font-bold sm:text-4xl md:text-5xl lg:text-6xl">
            Us
          </h1>
          <h2 className="font-mono text-xl leading-tight font-normal sm:text-2xl md:text-3xl lg:text-4xl">
            Glory of God.
            <br />
            Radical Grace.
            <br />
            Extravagant Worship.
          </h2>

          <p className="mt-4 max-w-lg text-sm leading-relaxed sm:text-base sm:leading-relaxed">
            We are a Jesus Church. A small tribe of His followers connected by
            our common faith and a deep desire to see our city [and the world]
            come to know His power and beauty. We are not perfect. But Jesus is.
            Thankfully, we are a Jesus Church.
          </p>
        </div>

        <div
          className="relative h-80 w-full md:h-112"
          data-aos="fade-left"
          data-aos-duration="800"
        >
          <Image
            src="/images/about.jpg"
            alt="about zcm"
            fill
            className="rounded-xl object-cover"
          />
        </div>
      </section>

      {/* Leadership section */}
      <section
        id="leadership"
        className="mx-auto grid max-w-6xl items-center gap-8 sm:gap-12 lg:grid-cols-[45%_55%] lg:gap-16"
      >
        <div
          className="relative h-64 w-full overflow-hidden rounded-xl sm:h-80 lg:h-105"
          data-aos="fade-right"
          data-aos-duration="800"
        >
          <Image
            src="/images/leadership.png"
            alt="Our Giving"
            fill
            className="object-cover"
            priority
          />
        </div>

        <div
          className="max-w-xl space-y-4"
          data-aos="fade-left"
          data-aos-duration="800"
        >
          <p className="text-xs tracking-wide sm:text-sm md:text-base">
            Our Leadership
          </p>
          <h2 className="text-2xl leading-tight font-semibold tracking-tight sm:text-3xl md:text-4xl lg:text-5xl">
            <span className="font-bold">Pastor</span>{" "}
            <span className="font-light">John & Bridget</span>
          </h2>

          <p className="text-sm leading-relaxed text-[#231F20]/80 sm:text-base sm:leading-relaxed">
            Lorem ipsum dolor sit amet consectetur. Nunc egestas aliquet
            lobortis turpis. Aliquet tristique in elementum sagittis leo nunc
            duis. At et ac tortor felis. Ipsum at ut sagittis blandit curabitur
            augue. Et ligula et orci in nunc. Nunc mollis ornare mauris
            fringilla consequat amet posuere velit. Orci tortor platea pharetra
            sed pulvinar sed ut pulvinar id. Quis at mattis vulputate fames a
            sapien posuere cras. Nec ullamcorper massa quam nisl aenean tortor.
          </p>
        </div>
      </section>

      {/* Story & Mission Section */}
      <section>
        <SectionBlock
          title={
            <>
              <span className="font-bold">Our</span>{" "}
              <span className="font-light">Story & Mission</span>
            </>
          }
        >
          <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:gap-10">
            {[
              {
                title: "Mission",
                description:
                  "As A church is to teach and preach the undiluted word of God for salvation, deliverance, healing and raising intercessors in every Family.",
              },
              {
                title: "Method: Our How",
                description:
                  "Through Evangelism, Bible studies, intense prayers, Delivering People that we would mentor to mentor others.",
              },
              {
                title: "Goal: Where we are heading",
                description:
                  "To see Souls save, grow in Christ, be disciples made intercessors and be Rapture ready for Christ.",
              },
              {
                title: "What makes Zion Covenant Ministries unique",
                description:
                  "Its is strong emphasis on covenant relationship with God, spiritual growth, prayer, prophetic teaching, and practical Christian living.",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                data-aos="fade-up"
                data-aos-delay={idx * 100}
                data-aos-duration="600"
              >
                <MissionBlock
                  title={item.title}
                  description={item.description}
                />
              </div>
            ))}
          </div>
        </SectionBlock>
      </section>

      {/* Services Section */}
      <section id="services">
        <SectionBlock
          title={
            <>
              <span className="font-bold">Our</span>{" "}
              <span className="font-light">Services</span>
            </>
          }
        >
          <div className="mx-auto grid max-w-6xl gap-5 place-self-center sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-8">
            {[...Array(3)].map((_, idx) => (
              <div
                key={idx}
                data-aos="fade-up"
                data-aos-delay={idx * 100}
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
        </SectionBlock>
      </section>

      {/* Ministries Section */}
      <section id="ministries">
        <SectionBlock
          title={
            <>
              <span className="font-bold">Our</span>{" "}
              <span className="font-light">Ministries</span>
            </>
          }
        >
          <MinistriesAccordion />
        </SectionBlock>
      </section>
    </div>
  );
}
