import { NextResponse } from "next/server";

import { jwtVerify } from "jose";

const { SECRET_KEY } = process.env;

export async function middleware(req) {
  const token = req.cookies.get("token")?.value;

  if (!token) {
    return NextResponse.json({ cookies: false }, { status: 200 });
  }

  try {
    const secret = new TextEncoder().encode(SECRET_KEY);

    const { payload } = await jwtVerify(token, secret);

    const id = payload.id;

    const headers = new Headers(req.headers);
    headers.set("x-user-id", id);

    return NextResponse.next({ request: { headers } });
  } catch {
    const res = NextResponse.json({ message: "Unauthorized!" }, { status: 401 });
    res.cookies.delete("token");
    return res;
  }
}

export const config = {
  matcher: [
    "/api/check-cookies",
    "/api/fetch-data",
    "/api/create-todo",
    "/api/update-todo/:path*",
    "/api/delete-todo/:path*",
    "/api/logout",
    "/api/task-asker",
  ],
};
