import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import dbConnect from "@/src/lib/dbConnect";
import User from "@/src/modals/Users";
import * as jwt from "jsonwebtoken";

export async function POST(request: NextRequest) {
  await dbConnect();

  const body = await request.json();
  console.log(body);

  const email = body.formData.email as string;
  const password = body.formData.password as string;

  // Validation
  if (!email || !password) {
    return NextResponse.json(
      {
        success: false,
        message: "*All fields are required",
      },
      {
        status: 400,
      },
    );
  }

  const getUser = await User.findOne({ email });

  if (!getUser) {
    return NextResponse.json(
      {
        success: false,
        message: "User does not exist",
      },
      {
        status: 400,
      },
    );
  }
  const isPasswordCorrect = await bcrypt.compare(password, getUser.password);

  if (!isPasswordCorrect) {
    return NextResponse.json(
      {
        success: false,
        message: "Invalid credentails",
      },
      {
        status: 400,
      },
    );
  }

  const token = jwt.sign(
    {
      name: getUser.name,
      email: getUser.email,
    },
    process.env.JWT_SECRET as string,
    {
      expiresIn: "7d",
    },
  );

  const response = NextResponse.json(
    {
      success: true,
      message: "Login successfull",
    },
    {
      status: 200,
    },
  );

  response.cookies.set("token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 60 * 60 * 24 * 7,
    path: "/",
  });

  return response;
}
