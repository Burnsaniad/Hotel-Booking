import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { getHotelById, getUserByEmail } from "@/database/queries";
import { getDayDifference } from "@/utils/data-util";
import PaymentForm from "@/components/payment/PaymentForm";

const PaymentPage = async ({
  params: { id },
  searchParams: { checkin, checkout },
}) => {
  const session = await auth();

  if (!session?.user) redirect("/login");

  const loggedInUser = await getUserByEmail(session?.user?.email);
  const hotelInfo = await getHotelById(id, checkin, checkout);

  const hasCheckInCheckOut = checkin && checkout;
  let cost = (hotelInfo?.highRate + hotelInfo?.lowRate) / 2;
  let days = 0;
  if (hasCheckInCheckOut) {
    days = getDayDifference(checkin, checkout);
    cost = cost * days;
  }

  return (
    <section className="min-h-screen bg-gray-50 pt-[120px] pb-16">
      <div className="container flex justify-center">
        <div className="w-full max-w-2xl bg-white/80 backdrop-blur rounded-2xl shadow-xl p-8 space-y-6">
          {/* Header */}
          <div>
            <h2 className="text-2xl font-bold">Payment Details</h2>
            <p className="text-sm text-gray-500 mt-1">
              Complete your booking securely
            </p>
          </div>

          {/* Booking Summary */}
          <div className="rounded-xl bg-indigo-50 p-5 space-y-2">
            <p className="font-semibold">{hotelInfo?.name}</p>
            <p className="text-sm text-gray-600">
              {checkin} → {checkout} ({days} night{days > 1 && "s"})
            </p>
            <p className="text-lg font-bold text-indigo-600">Total: ${cost}</p>
          </div>

          {/* Payment Form */}
          <PaymentForm
            hotelInfo={hotelInfo}
            checkin={checkin}
            checkout={checkout}
            cost={cost}
            loggedInUser={loggedInUser}
          />
        </div>
      </div>
    </section>
  );
};

export default PaymentPage;
