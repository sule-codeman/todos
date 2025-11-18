import { NextResponse } from "next/server";

export async function GET(req) {
  const res = NextResponse.json({ message: "OK!" }, { status: 200 });
  res.cookies.delete("token");
  return res;
}
