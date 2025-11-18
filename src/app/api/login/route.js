import { NextResponse } from "next/server";

import userModel from "@/models/user.model";

import connectDB from "@/lib/db";

const { COOKIES_SECURE, COOKIE_SAMESITE } = process.env;

export async function POST(req) {
  await connectDB();

  const { username, password } = await req.json();

  const user = await userModel.findOne({ username: username.toLowerCase() }).select("+password");

  if (!user) {
    return NextResponse.json({ message: "Invalid credentials!" }, { status: 401 });
  }

  const isCredentialsMatch = await user.comparePassword(password);

  if (!isCredentialsMatch) {
    return NextResponse.json({ message: "Invalid credentials!" }, { status: 401 });
  }

  const token = await user.signToken();

  const res = NextResponse.json({ message: "OK!" }, { status: 200 });

  res.cookies.set("token", token, {
    httpOnly: true,
    secure: COOKIES_SECURE == "true",
    sameSite: COOKIE_SAMESITE,
    path: "/",
  });

  return res;
}
