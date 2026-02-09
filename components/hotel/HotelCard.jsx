import Image from "next/image";
import HotelSummaryInfo from "./HotelSummaryInfo";

const HotelCard = ({ hotel, checkin, checkout }) => {
  return (
    <div className="flex flex-col md:flex-row gap-6 p-4 bg-white rounded-2xl shadow hover:shadow-lg transition">
      {/* Image */}
      <div className="relative w-full md:max-w-[260px] h-[170px] overflow-hidden rounded-xl shrink-0">
        <Image
          src={hotel?.thumbNailUrl || "/hotel-placeholder.jpg"}
          alt="Hotel"
          className="object-cover hover:scale-105 transition"
          fill
        />
      </div>

      <HotelSummaryInfo
        fromListPage={true}
        hotel={hotel}
        checkin={checkin}
        checkout={checkout}
      />
    </div>
  );
};

export default HotelCard;
