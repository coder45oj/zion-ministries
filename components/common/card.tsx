import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { Button } from "../ui/button";
import Link from "next/link";

interface CardProps {
  blog?: boolean;
  imageUrl?: string;
  title?: string;
  description?: string;
}

const Card = ({ blog, imageUrl, title, description }: CardProps) => {
  return (
    <div className="relative h-64 w-full max-w-sm overflow-hidden rounded-2xl">
      <Image
        src={imageUrl || "/images/card-bg.jpg"}
        alt="card background"
        fill
        className="object-cover"
        priority
      />

      <div className="absolute inset-0 bg-black/50" />

      <div className="relative z-10 flex h-full flex-col items-start p-6 text-white">
        <div className={`flex-1 ${blog && "self-end"}`}>
          {blog ? (
            <Button
              size="icon-lg"
              className="cursor-pointer rounded-full bg-white! text-black! transition hover:opacity-90"
              asChild
            >
              <Link href="/blogs/slug">
                <ArrowRight className="size-6 -rotate-45" />
              </Link>
            </Button>
          ) : (
            <Image
              src="/icons/card-icon.svg"
              alt="card icon"
              height={30}
              width={30}
            />
          )}
        </div>
        <div>
          <h3 className="text-xl font-semibold">{title || "Mission"}</h3>
          <p className="mt-2 line-clamp-5 text-sm">
            {description ||
              "As A church is to teach and preach the undiluted word of God for salvation, deliverance, healing and raising intercessors in every Family."}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Card;
