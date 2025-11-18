import { NextResponse } from "next/server";

import userModel from "@/models/user.model";

import { GoogleGenAI } from "@google/genai";

import connectDB from "@/lib/db";

const ai = new GoogleGenAI({});

export async function POST(req) {
  await connectDB();

  const id = req.headers?.get("x-user-id");

  const { chat, input } = await req.json();

  const user = await userModel.findById(id);

  const todos = user.todos;

  const prompt = `Chat History: ${JSON.stringify(chat ?? [])}\nTasks: ${JSON.stringify(todos)}, ${input}.\nResponse in English and don't use special characters and next lines! If it's irrelevant, just talk normally and don't mention tasks. Remember you can't edit anything and refer only to chat history.`;

  try {
    const res = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    const output = res.text;

    return NextResponse.json({ output });
  } catch (error) {
    return NextResponse.json({ error }, { status: 500 });
  }
}
