import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { authCookie, hashPassword, signSession } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").toLowerCase().trim();
    const password = String(formData.get("password") ?? "").trim();

    // Validation
    if (!name || !email || !password) {
      return NextResponse.redirect(new URL("/register?error=invalid", request.url));
    }

    if (password.length < 6) {
      return NextResponse.redirect(new URL("/register?error=invalid", request.url));
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.redirect(new URL("/register?error=invalid", request.url));
    }

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.redirect(new URL("/register?error=exists", request.url));
    }

    const passwordHash = await hashPassword(password);
    const user = await prisma.user.create({
      data: {
        name,
        email,
        passwordHash,
      },
    });

    const token = signSession(user);
    const response = NextResponse.redirect(new URL("/", request.url));
    response.cookies.set(authCookie.name, token, authCookie.options);

    return response;
  } catch (error) {
    console.error("Register error:", error);
    return NextResponse.redirect(new URL("/register?error=server", request.url));
  }
}
