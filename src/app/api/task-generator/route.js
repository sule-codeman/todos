import { NextResponse } from "next/server";

import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({});

export async function POST(req) {
  const { input } = await req.json();

  const prompt = `Extract the main task from ${input}, turn it into a clear to-do, create two more tone-varied to-do versions, and return only a JSON array of three to-do strings with nothing else. If no task is found, return an empty array.`;

  try {
    const res = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });
    
    const tasks = JSON.parse(res.text);

    return NextResponse.json({ tasks });
  } catch (error) {
    return NextResponse.json({ error }, { status: 500 });
  }
}
