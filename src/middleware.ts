import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

type TokenPayload = {
  sub: string;
  role: string;
  email: string;
};

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;
  const jwtSecret = process.env.JWT_SECRET;

  if (!jwtSecret) {
    if (pathname.startsWith("/admin") || pathname.startsWith("/account") || pathname.startsWith("/orders")) {
      return NextResponse.redirect(new URL("/login", request.url));
    }

    return NextResponse.next();
  }

  const jwtSecretBytes = new TextEncoder().encode(jwtSecret);

  // Protect admin routes
  if (pathname.startsWith("/admin")) {
    const token = request.cookies.get("session_token")?.value;

    if (!token) {
      return NextResponse.redirect(new URL("/login", request.url));
    }

    try {
      const verified = await jwtVerify(token, jwtSecretBytes);
      const payload = verified.payload as TokenPayload;
      if (payload.role !== "ADMIN") {
        return NextResponse.redirect(new URL("/", request.url));
      }
    } catch {
      return NextResponse.redirect(new URL("/login", request.url));
    }
  }

  // Protect user routes
  if (pathname.startsWith("/account") || pathname.startsWith("/orders")) {
    const token = request.cookies.get("session_token")?.value;

    if (!token) {
      return NextResponse.redirect(new URL("/login", request.url));
    }

    try {
      await jwtVerify(token, jwtSecretBytes);
    } catch {
      return NextResponse.redirect(new URL("/login", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/admin/:path*",
    "/account/:path*",
    "/orders/:path*",
  ],
};
