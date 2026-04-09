import { NextResponse } from "next/server";
import { authCookie } from "@/lib/auth";

export async function POST(request: Request) {
  const response = NextResponse.redirect(new URL("/", request.url));
  response.cookies.delete(authCookie.name);
  return response;
}
