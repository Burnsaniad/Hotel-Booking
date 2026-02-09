import { getAllHotels } from "@/database/queries";
import HotelCard from "./HotelCard";
import NoHotel from "./NoHotel";

const HotelList = async ({ destination, checkin, checkout, category }) => {
  const allHotels = await getAllHotels(
    destination,
    checkin,
    checkout,
    category,
  );

  return (
    <div className="col-span-12 lg:col-span-9 space-y-6">
      {allHotels.length > 0 ? (
        allHotels.map((hotel) => (
          <HotelCard
            key={hotel.id}
            hotel={hotel}
            checkin={checkin}
            checkout={checkout}
          />
        ))
      ) : (
        <NoHotel />
      )}
    </div>
  );
};

export default HotelList;
