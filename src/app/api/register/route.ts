import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import dbConnect from "@/src/lib/dbConnect";
import User from "@/src/modals/Users";

export async function POST(request: NextRequest) {
  await dbConnect();

  const body = await request.json();
  console.log(body);

  const name = body.formData.name as string;
  const email = body.formData.email as string;
  const password = body.formData.password as string;
  const confirmPassword = body.formData.confirmPassword as string;

  // Validation
  if (!name || !email || !password) {
    return NextResponse.json(
      {
        success: false,
        message: "*All fields are required",
      },
      {
        status: 401,
      },
    );
  }

  if (password !== confirmPassword) {
    return NextResponse.json(
      {
        success: false,
        message: "*Passwords do not match ",
      },
      {
        status: 401,
      },
    );
  }

  const existingUser = await User.findOne({ email });

  if (existingUser) {
    return NextResponse.json(
      {
        success: false,
        message: "*User already exists",
      },
      {
        status: 401,
      },
    );
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  await User.create({
    name,
    email,
    password: hashedPassword,
  });

  return NextResponse.json(
    {
      success: true,
      message: "*Registration Successfull",
    },
    {
      status: 201,
    },
  );
}
