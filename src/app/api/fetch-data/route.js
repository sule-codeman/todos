import { NextResponse } from "next/server";

import userModel from "@/models/user.model";

import connectDB from "@/lib/db";

export async function GET(req) {
  await connectDB();

  const id = req.headers?.get("x-user-id");
  const user = await userModel.findById(id);

  const { username, todos } = user;

  return NextResponse.json({ username, todos }, { status: 200 });
}
