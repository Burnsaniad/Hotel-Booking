"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

const PaymentForm = ({ hotelInfo, checkin, checkout, cost, loggedInUser }) => {
  const [error, setError] = useState(null);
  const router = useRouter();

  async function onSubmit(event) {
    event.preventDefault();
    try {
      const formData = new FormData(event.currentTarget);
      const hotelId = hotelInfo?.id;
      const userId = loggedInUser?.id;
      const checkin = formData.get("checkin");
      const checkout = formData.get("checkout");

      const res = await fetch("/api/auth/payment", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          hotelId,
          userId,
          checkin,
          checkout,
        }),
      });
      res.status === 201 && router.push("/bookings");
    } catch (error) {
      console.error(error);
      setError(error.message);
    }
  }
  return (
    <form className="space-y-6" onSubmit={onSubmit}>
      {/* Personal Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium">Name</label>
          <input
            type="text"
            defaultValue={loggedInUser?.name}
            name="name"
            className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>

        <div>
          <label className="text-sm font-medium">Email</label>
          <input
            type="email"
            defaultValue={loggedInUser?.email}
            name="email"
            className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>
      </div>

      {/* Dates */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium">Check in</label>
          <input
            type="date"
            value={checkin}
            name="checkin"
            readOnly
            className="w-full mt-1 px-4 py-2 border rounded-lg bg-gray-100"
          />
        </div>

        <div>
          <label className="text-sm font-medium">Checkout</label>
          <input
            type="date"
            value={checkout}
            name="checkout"
            readOnly
            className="w-full mt-1 px-4 py-2 border rounded-lg bg-gray-100"
          />
        </div>
      </div>

      {/* Card Info */}
      <div>
        <label className="text-sm font-medium">Card Number</label>
        <input
          type="text"
          placeholder="1234 5678 9012 3456"
          className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium">Expiry</label>
          <input
            type="text"
            placeholder="MM/YY"
            className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>

        <div>
          <label className="text-sm font-medium">CVV</label>
          <input
            type="password"
            placeholder="***"
            className="w-full mt-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
          />
        </div>
      </div>

      {/* Security note */}
      <p className="text-xs text-gray-500 flex items-center gap-2">
        🔒 Your payment information is encrypted and secure
      </p>

      {/* Submit */}
      <button
        type="submit"
        className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold hover:opacity-90 transition"
      >
        Pay ${cost}
      </button>
    </form>
  );
};

export default PaymentForm;
