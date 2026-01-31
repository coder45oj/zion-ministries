import Image from "next/image";
import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

type Ministry = {
  id: string;
  number: string;
  title: string;
  description: React.ReactNode;
  image?: { src: string; alt?: string };
};

interface Props {
  items?: Ministry[];
  className?: string;
}

const DEFAULT_ITEMS: Ministry[] = [
  {
    id: "item-1",
    number: "01",
    title: "Children's Ministry",
    description:
      "Our Children's Ministry provides a safe and nurturing environment where kids can learn about God's love through age-appropriate lessons, activities, and worship. We focus on building a strong foundation of faith that will last a lifetime.",
    image: { src: "/images/about.jpg", alt: "Children's Ministry" },
  },
  {
    id: "item-2",
    number: "02",
    title: "Youth Ministry",
    description:
      "The Youth Ministry empowers teenagers to grow in their faith, develop meaningful relationships, and discover their God-given purpose through weekly gatherings, events, and mentorship opportunities.",
  },
  {
    id: "item-3",
    number: "03",
    title: "Women's Ministry",
    description:
      "Our Women's Ministry creates spaces for women to connect, grow spiritually, and support one another through Bible studies, fellowship events, and service opportunities that strengthen their walk with Christ.",
  },
  {
    id: "item-4",
    number: "04",
    title: "Men's Ministry",
    description:
      "The Men's Ministry challenges men to become spiritual leaders in their homes, church, and community through discipleship, accountability groups, and practical teachings that apply faith to everyday life.",
  },
  {
    id: "item-5",
    number: "05",
    title: "Worship & Arts Ministry",
    description:
      "Our Worship & Arts Ministry leads the congregation in authentic worship through music, creative arts, and media. We believe worship is a lifestyle and seek to honor God through excellence in artistic expression.",
  },
];

const MinistriesAccordion = ({ items = DEFAULT_ITEMS, className }: Props) => {
  return (
    <Accordion
      type="multiple"
      className={`mx-auto w-full max-w-6xl ${className ?? ""}`}
    >
      {items.map((item) => (
        <AccordionItem
          key={item.id}
          value={item.id}
          className="border-b border-gray-300 py-4"
        >
          <AccordionTrigger className="group px-0 text-left text-lg font-semibold ring-0! hover:no-underline">
            <span className="flex items-center gap-3">
              <span className="text-2xl font-light text-[#0E121666]">
                {item.number}
              </span>
              <span>{item.title}</span>
            </span>
          </AccordionTrigger>

          <AccordionContent className="px-0 pb-6 text-base text-gray-700">
            {item.image ? (
              <div className="grid gap-6 md:grid-cols-2">
                <div>{item.description}</div>
                <div className="relative h-64 w-full">
                  <Image
                    src={item.image.src}
                    alt={item.image.alt ?? item.title}
                    fill
                    className="rounded-lg object-cover"
                  />
                </div>
              </div>
            ) : (
              <div>{item.description}</div>
            )}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
};

export default MinistriesAccordion;
