import Image from "next/image";

interface ServiceCardProps {
  title: string;
  date: string;
  time: string;
  image: string;
}

export default function ServiceCard({
  title,
  date,
  time,
  image,
}: ServiceCardProps) {
  return (
    <div className="relative h-90 w-70 overflow-hidden rounded-3xl">
      {/* Background image */}
      <Image src={image} alt={title} fill className="object-cover" priority />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Content */}
      <div className="absolute bottom-0 z-10 p-6 text-white">
        <h3 className="text-xl leading-snug font-semibold">{title}</h3>

        <p className="mt-2 text-sm font-light opacity-90">
          {date} &nbsp;—&nbsp; {time}
        </p>
      </div>
    </div>
  );
}
