import BookingCard from "./BookingCard";

const PastBooking = ({ bookings }) => {
  return (
    <div className="relative rounded-2xl bg-gray-50 p-6 space-y-6 border border-gray-400">

      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold flex items-center gap-2">
            🕛 Past Bookings
          </h2>
          <p className="text-xs text-gray-500 mt-1">
            Your completed stays
          </p>
        </div>

        <span className="text-xs px-3 py-1 rounded-full bg-green-100 text-green-700">
          Completed
        </span>
      </div>

      {/* Timeline */}
      <div className="relative pl-6 space-y-4 border-l-2 border-gray-200">
        {bookings.map((booking) => (
          <div key={booking.id} className="relative">
            {/* Dot */}
            <span className="absolute -left-[9px] top-6 w-4 h-4 rounded-full bg-green-500 ring-4 ring-gray-50" />

            <BookingCard
              booking={booking}
              hotelId={booking.hotelId}
              checkout={booking.checkout}
              checkin={booking.checkin}
              variant="past"
            />
          </div>
        ))}
      </div>

    </div>
  );
};

export default PastBooking;
