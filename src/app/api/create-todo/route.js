import { NextResponse } from "next/server";

import userModel from "@/models/user.model";

import connectDB from "@/lib/db";

export async function POST(req) {
  await connectDB();

  const id = req.headers?.get("x-user-id");

  const { task } = await req.json();

  const user = await userModel.findById(id);

  user.todos.push({ task });
  await user.save();

  return NextResponse.json({ message: "Created!" }, { status: 201 });
}
