import { NextResponse } from "next/server";

import userModel from "@/models/user.model";

import connectDB from "@/lib/db";

export async function PATCH(req) {
  await connectDB();

  const id = req.headers?.get("x-user-id");
  const todoId = req.nextUrl.pathname.split("/").pop();

  const user = await userModel.findById(id);

  const todo = user.todos.id(todoId);

  todo.completed = !todo.completed;
  await user.save();

  return NextResponse.json({ message: "OK!" }, { status: 200 });
}
