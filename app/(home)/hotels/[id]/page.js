import Summary from "@/components/hotel/details/Summary";
import Gallery from "@/components/hotel/details/Gallery";
import Overview from "@/components/hotel/details/Overview";
import { getHotelById } from "@/database/queries";

const HotelDetailsPage = async ({
  params: { id },
  searchParams: { checkin, checkout },
}) => {
  const hotelInfo = await getHotelById(id, checkin, checkout);

  return (
    <section className="pt-[100px] pb-20 px-5 bg-gray-50">
      <div className="container space-y-10">
        <Summary hotelInfo={hotelInfo} checkin={checkin} checkout={checkout} />

        <Gallery gallery={hotelInfo?.gallery || []} />

        <Overview overview={hotelInfo?.shortDescription} />
      </div>
    </section>
  );
};

export default HotelDetailsPage;
