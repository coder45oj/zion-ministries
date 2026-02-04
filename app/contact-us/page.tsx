import CustomForm from "@/components/common/custom-form";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function ContactPage() {
  return (
    <div className="container mx-auto space-y-12 px-4 sm:space-y-16 sm:px-6 lg:space-y-24">
      {/* Map */}
      <section
        className="relative overflow-hidden rounded-lg sm:rounded-xl"
        data-aos="fade-up"
        data-aos-duration="800"
      >
        <div className="aspect-video w-full bg-gray-200 sm:aspect-21/9">
          <iframe
            className="h-full w-full"
            style={{ border: 0 }}
            referrerPolicy="no-referrer-when-downgrade"
            loading="lazy"
            allowFullScreen
            aria-hidden="false"
            tabIndex={0}
            src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3464.3413927291745!2d-95.6499166!3d29.7388314!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8640dea022f6c0f5%3A0x67af84c237f4cc88!2sZion%20Covenant%20Ministries!5e0!3m2!1sen!2sng!4v1770050239531!5m2!1sen!2sng"
          />
        </div>
      </section>

      <section className="space-y-8 sm:space-y-12">
        {/* Heading */}
        <div
          className="mx-auto max-w-2xl space-y-3 text-center sm:space-y-4"
          data-aos="fade-up"
          data-aos-duration="800"
        >
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl md:text-4xl lg:text-5xl">
            <span className="font-bold">Drop a</span>{" "}
            <span className="font-light">Prayer Request</span>
          </h2>

          <p className="text-sm leading-relaxed sm:text-base sm:leading-relaxed md:text-lg">
            Sign up below for the latest news and updates from Zion Covenant
            Ministries
          </p>
        </div>

        {/* Content */}
        <div className="grid gap-8 sm:gap-10 md:grid-cols-[auto_1fr] md:gap-12 lg:gap-16">
          {/* Socials */}
          <div
            className="flex justify-center md:justify-start"
            data-aos="fade-right"
            data-aos-duration="800"
          >
            <div className="flex flex-row gap-4 md:flex-col md:gap-5">
              {[
                { src: "/icons/facebook.svg", alt: "Facebook" },
                { src: "/icons/x.svg", alt: "X / Twitter" },
                { src: "/icons/instagram.svg", alt: "Instagram" },
                { src: "/icons/youtube.svg", alt: "YouTube" },
                { src: "/icons/threads.svg", alt: "Threads" },
              ].map((social, idx) => (
                <div
                  key={idx}
                  data-aos="fade-up"
                  data-aos-delay={idx * 50}
                  data-aos-duration="400"
                >
                  <SocialBtn src={social.src} alt={social.alt} />
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="w-full" data-aos="fade-left" data-aos-duration="800">
            <CustomForm />
          </div>
        </div>
      </section>
    </div>
  );
}

const SocialBtn = ({ src, alt }: { src: string; alt: string }) => {
  return (
    <Button
      asChild
      variant="secondary"
      size="icon-lg"
      className="cursor-pointer rounded-full transition hover:scale-105 hover:shadow-md"
    >
      <a href="#" target="_blank" rel="noopener noreferrer">
        <Image
          src={src}
          alt={alt}
          width={22}
          height={22}
          className="shrink-0"
        />
      </a>
    </Button>
  );
};
