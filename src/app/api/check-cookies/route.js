import { NextResponse } from "next/server";

export async function GET(req) {
  return NextResponse.json({ cookies: true }, { status: 200 });
}
