import { getHotelById } from "@/database/queries";
import { getDayDifference } from "@/utils/data-util";

export default async function BookingCard({
  hotelId,
  checkin,
  checkout,
}) {
  const hotelInfo = await getHotelById(hotelId);
  const days = getDayDifference(checkin, checkout);
  const pricePerNight = (hotelInfo?.highRate + hotelInfo?.lowRate) / 2;
  const totalCost = pricePerNight * days;

  return (
    <div className="rounded-xl bg-white/90 text-gray-800 p-5 shadow hover:shadow-lg transition">

      {/* Hotel Name */}
      <h3 className="font-semibold text-lg leading-tight">
        {hotelInfo?.name}
      </h3>

      {/* Dates */}
      <p className="text-sm text-gray-500 mt-1">
        📅 {checkin} → {checkout}
        <span className="ml-1">
          ({days} night{days > 1 && "s"})
        </span>
      </p>

      {/* Price */}
      <div className="flex justify-between items-center mt-4">
        <p className="text-sm text-gray-500">
          ${pricePerNight}/night × {days}
        </p>

        <p className="text-lg font-bold text-indigo-600">
          ${totalCost}
        </p>
      </div>
    </div>
  );
}
