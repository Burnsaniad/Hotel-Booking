import Link from "next/link";
import HotelRatingReview from "./HotelRatingReview";
const HotelSummaryInfo = ({ fromListPage, hotel, checkin, checkout }) => {
  let params = "";
  if (checkin && checkout) {
    params = `?checkin=${checkin}&checkout=${checkout}`;
  }
  console.log(params);
  return (
    <div className="flex flex-col md:flex-row justify-between flex-1 gap-6">
      {/* Left */}
      <div className="space-y-2">
        <h2
          className={fromListPage ? "font-bold text-lg" : "font-bold text-2xl"}
        >
          {hotel?.name}
        </h2>

        <p className="text-sm text-gray-500 flex items-center gap-1">
          📍 {hotel?.city}
        </p>

        <HotelRatingReview id={hotel?.id} />
        <span
          className={`${hotel?.isBooked ? "text-red-500" : "text-green-600"}`}
        >
          {hotel?.isBooked ? "Not Available" : "Available"}
        </span>
      </div>

      {/* Right */}
      <div className="flex flex-row md:flex-col items-center md:items-end justify-between md:justify-center gap-4">
        <div className="text-left md:text-right">
          <h2 className="text-2xl font-bold text-indigo-600">
            ${(hotel?.highRate + hotel?.lowRate) / 2}
          </h2>
          <p className="text-xs text-gray-500">per night</p>
        </div>

        {fromListPage ? (
          <Link
            href={`/hotels/${hotel?.id}${params}`}
            className="px-5 py-2 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:opacity-90 transition"
          >
            View Details
          </Link>
        ) : (
          <Link
            href={hotel?.isBooked ? "#" : `/hotels/${hotel?.id}/payment${params}`}
            className="px-5 py-2 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:opacity-90 transition"
          >
            Book Now
          </Link>
        )}
      </div>
    </div>
  );
};

export default HotelSummaryInfo;
