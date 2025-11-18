import { NextResponse } from "next/server";

import userModel from "@/models/user.model";

import connectDB from "@/lib/db";

const { COOKIES_SECURE, COOKIE_SAMESITE } = process.env;

export async function POST(req) {
  await connectDB();

  const { username, password } = await req.json();

  const errors = [];

  if (username.length < 4 || username.length > 20) {
    errors.push({
      path: "username",
      msg: "Must be 4-20 characters long",
    });
  }

  if (!/^[A-Za-z0-9]/.test(username)) {
    errors.push({
      path: "username",
      msg: "Must start with a letter or number",
    });
  }

  if (!/^[a-zA-Z0-9._-]+$/.test(username)) {
    errors.push({
      path: "username",
      msg: "Only letters, numbers, and ._- allowed",
    });
  }

  if (password.length < 6 || password.length > 20) {
    errors.push({
      path: "password",
      msg: "Must be 6-20 characters long",
    });
  }

  if (!/^(?=.*[a-zA-Z])(?=.*\d).+$/.test(password)) {
    errors.push({
      path: "password",
      msg: "At least one letter and number",
    });
  }

  if (errors.length > 0) {
    return NextResponse.json({ errors }, { status: 400 });
  }

  const isUserExist = await userModel.findOne({
    username: username.toLowerCase(),
  });

  if (isUserExist) {
    return NextResponse.json({ message: "Username not available!" }, { status: 409 });
  }

  const user = await userModel.create({
    username: username.toLowerCase(),
    password: await userModel.hashPassword(password),
  });

  const token = await user.signToken();

  const res = NextResponse.json({ message: "Created!" }, { status: 201 });

  res.cookies.set("token", token, {
    httpOnly: true,
    secure: COOKIES_SECURE == "true",
    sameSite: COOKIE_SAMESITE,
    path: "/",
  });

  return res;
}
