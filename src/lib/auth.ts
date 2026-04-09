import { Role, type User } from "@prisma/client";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";

const AUTH_COOKIE = "session_token";

type SessionPayload = {
  sub: string;
  role: Role;
  email: string;
};

export async function hashPassword(password: string) {
  return bcrypt.hash(password, 10);
}

export async function verifyPassword(password: string, hash: string) {
  return bcrypt.compare(password, hash);
}

export function signSession(user: Pick<User, "id" | "email" | "role">) {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("JWT_SECRET is not set");
  }

  return jwt.sign(
    {
      sub: user.id,
      role: user.role,
      email: user.email,
    } satisfies SessionPayload,
    secret,
    {
      expiresIn: "7d",
    },
  );
}

export function verifySession(token: string): SessionPayload | null {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    return null;
  }

  try {
    return jwt.verify(token, secret) as SessionPayload;
  } catch {
    return null;
  }
}

export async function getCurrentSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(AUTH_COOKIE)?.value;

  if (!token) {
    return null;
  }

  return verifySession(token);
}

export const authCookie = {
  name: AUTH_COOKIE,
  options: {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  },
};

export function isAdminRole(role?: Role | null) {
  return role === Role.ADMIN;
}
