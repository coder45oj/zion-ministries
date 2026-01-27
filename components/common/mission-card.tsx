import Image from "next/image";

const MissionCard = () => {
  return (
    <div className="relative h-64 w-full max-w-sm overflow-hidden rounded-2xl">
      <Image
        src="/images/card-bg.jpg"
        alt="card background"
        fill
        className="object-cover"
        priority
      />

      <div className="absolute inset-0 bg-black/50" />

      <div className="relative z-10 flex h-full flex-col items-start p-6 text-white">
        <div className="flex-1">
          <Image
            src="/icons/card-icon.svg"
            alt="card icon"
            height={30}
            width={30}
          />
        </div>
        <div>
          <h3 className="text-xl font-semibold">Mission</h3>
          <p className="mt-2 text-sm">
            As A church is to teach and preach the undiluted word of God for
            salvation, deliverance, healing and raising intercessors in every
            Family.
          </p>
        </div>
      </div>
    </div>
  );
};

export default MissionCard;
