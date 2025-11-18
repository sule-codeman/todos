import { NextResponse } from "next/server";

import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({});

export async function POST(req) {
  const { task } = await req.json();

  const prompt = `Fix grammar and spelling of this task: '${task}' without changing the original meaning or tone. And give only fix version of the task, nothing else.`;

  try {
    const res = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    return NextResponse.json({ task: res.text });
  } catch (error) {
    return NextResponse.json({ error }, { status: 500 });
  }
}
