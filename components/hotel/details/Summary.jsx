import HotelSummaryInfo from "../HotelSummaryInfo";

const Summary = ({ hotelInfo, checkin, checkout }) => {
  return (
    <section className="pt-[30px]">
      <div className="container">

        <div className="flex flex-col md:flex-row justify-between gap-6 p-6 rounded-2xl bg-white/80 backdrop-blur shadow">

          {/* Left : Hotel Info */}
          <HotelSummaryInfo fromListPage={false} hotel={hotelInfo} checkin={checkin} checkout={checkout} />

        </div>

      </div>
    </section>
  );
};

export default Summary;
