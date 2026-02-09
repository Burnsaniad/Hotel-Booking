import { bookingModel } from "@/models/booking-model";
import { dbConnect } from "@/service/mongo";
import { NextResponse } from "next/server";
import mongoose from "mongoose";

export const POST = async (request) => {
  const { hotelId, userId, checkin, checkout } = await request.json();
  if (!hotelId || !userId || !checkin || !checkout) {
    return NextResponse.json(
      { message: "All fields are required" },
      { status: 400 },
    );
  }

  if (
    !mongoose.Types.ObjectId.isValid(hotelId) ||
    !mongoose.Types.ObjectId.isValid(userId)
  ) {
    return NextResponse.json(
      { message: "Invalid hotelId or userId" },
      { status: 400 },
    );
  }

  await dbConnect();

  const payload = {
    hotelId: new mongoose.Types.ObjectId(hotelId),
    userId: new mongoose.Types.ObjectId(userId),
    checkin,
    checkout,
  };

  try {
    await bookingModel.create(payload);
    return new NextResponse("A New Booking has been created", {
      status: 201,
    });
  } catch (err) {
    return new NextResponse(err.message, {
      status: 500,
    });
  }
};
