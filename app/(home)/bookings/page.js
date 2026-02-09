import ProfileInfo from "@/components/user/ProfileInfo";
import PastBooking from "@/components/user/booking/PastBooking";
import UpcomingBooking from "@/components/user/booking/UpcomingBooking";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { getBookingsByUser, getUserByEmail } from "@/database/queries";

const BookingsPage = async () => {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  const loggedInUser = await getUserByEmail(session?.user?.email);
  const bookings = await getBookingsByUser(loggedInUser?.id);

  const pastBookings = bookings.filter((booking) => {
    return new Date(booking.checkin) < new Date();
  });

  const upcomingBookings = bookings.filter((booking) => {
    return new Date(booking.checkin) > new Date();
  });
  return (
    <section className="mt-[90px] min-h-screen bg-gray-50 pb-20">
      <div className="container px-4 space-y-10">
        {/* Header */}
        <ProfileInfo />

        {/* Bookings */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <PastBooking bookings={pastBookings} />
          </div>

          <UpcomingBooking bookings={upcomingBookings} />
        </div>
      </div>
    </section>
  );
};

export default BookingsPage;
