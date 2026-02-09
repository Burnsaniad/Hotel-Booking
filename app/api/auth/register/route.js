import { NextResponse } from "next/server";
import { dbConnect } from "@/service/mongo";
import bcrypt from "bcryptjs";
import { userModel } from "@/models/user-model";

export async function POST(request) {
  try {
    const { fname, lname, email, password } = await request.json();
    if(!fname || !lname || !email || !password) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 },
      );
    }
    await dbConnect();
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = {
      name: `${fname} ${lname}`,
      email,
      password: hashedPassword,
    };

    await userModel.create(newUser);

    return NextResponse.json(
      { message: "User registered successfully" },
      { status: 201 },
    );
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
