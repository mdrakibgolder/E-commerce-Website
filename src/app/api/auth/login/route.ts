import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { authCookie, signSession, verifyPassword } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const email = String(formData.get("email") ?? "").toLowerCase().trim();
    const password = String(formData.get("password") ?? "").trim();

    // Validate input
    if (!email || !password) {
      return NextResponse.redirect(new URL("/login?error=invalid", request.url));
    }

    const user = await prisma.user.findUnique({ where: { email } });

    if (!user) {
      return NextResponse.redirect(new URL("/login?error=invalid", request.url));
    }

    const valid = await verifyPassword(password, user.passwordHash);
    if (!valid) {
      return NextResponse.redirect(new URL("/login?error=invalid", request.url));
    }

    const token = signSession(user);
    const response = NextResponse.redirect(new URL("/", request.url));
    response.cookies.set(authCookie.name, token, authCookie.options);

    return response;
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.redirect(new URL("/login?error=server", request.url));
  }
}
