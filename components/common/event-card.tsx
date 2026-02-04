import { Badge } from "../ui/badge";

const EventCard = () => {
  return (
    <div className="flex w-full flex-col gap-4 border-b border-gray-200 py-5 last:border-none sm:flex-row">
      {/* Date Badge */}
      <div className="flex size-16 shrink-0 flex-col items-center justify-center rounded-lg bg-white sm:h-20 sm:w-20">
        <div className="font-mono text-2xl font-bold text-[#0E1216] sm:text-3xl">
          11
        </div>
        <div className="text-xs text-gray-500 uppercase sm:text-sm">JAN</div>
      </div>

      {/* Event Details */}
      <div className="flex min-w-0 flex-1 flex-col gap-2 text-[#0E1216]">
        <div>
          <h1 className="line-clamp-1 text-base font-semibold sm:text-xl">
            Welcome to Church
          </h1>

          <p className="text-sm sm:text-base">11:00 AM</p>
          <p className="line-clamp-1 text-sm font-normal sm:text-base">
            Discover the heartbeat of Zion Covenant Ministries! Discover the
            heartbeat of Zion Covenant Ministries!
          </p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          <Badge className="bg-white text-xs font-normal text-[#0E1216]">
            General
          </Badge>
          <Badge className="bg-white text-xs font-normal text-[#0E1216]">
            Welcome to Church
          </Badge>
          <Badge className="bg-white text-xs font-normal text-[#0E1216]">
            Truth
          </Badge>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
