import { NextResponse } from "next/server";

import userModel from "@/models/user.model";

import connectDB from "@/lib/db";

export async function DELETE(req) {
  await connectDB();

  const id = req.headers?.get("x-user-id");
  const todoId = req.nextUrl.pathname.split("/").pop();

  const user = await userModel.findById(id);

  user.todos.id(todoId).deleteOne();
  await user.save();

  return NextResponse.json({ message: "OK!" }, { status: 200 });
}
