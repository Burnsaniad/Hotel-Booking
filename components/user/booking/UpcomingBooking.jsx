import BookingCard from "./BookingCard";

const UpcomingBooking = ({ bookings }) => {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 p-[2px]">
      
      <div className="rounded-2xl bg-white/10 backdrop-blur-lg p-6 space-y-6 text-white">

        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold flex items-center gap-2">
              ⏳ Upcoming Bookings
            </h2>
            <p className="text-xs text-white/70 mt-1">
              Your scheduled stays
            </p>
          </div>

          <span className="text-xs px-3 py-1 rounded-full bg-white/20">
            Scheduled
          </span>
        </div>

        {/* Booking Cards */}
        <div className="space-y-4">
          {bookings.map((booking) => (
            <BookingCard
              key={booking.id}
              booking={booking}
              hotelId={booking.hotelId}
              checkout={booking.checkout}
              checkin={booking.checkin}
            />
          ))}
        </div>

        {/* CTA */}
        <button className="w-full py-3 rounded-xl bg-white text-indigo-600 font-semibold hover:bg-gray-100 transition">
          View All Bookings
        </button>

      </div>
    </div>
  );
};

export default UpcomingBooking;
