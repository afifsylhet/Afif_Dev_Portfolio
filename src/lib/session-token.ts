import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";
import { sessionCookieName, useSecureAuthCookies } from "@/lib/auth-env";

/** Read session JWT from request — tries secure + legacy cookie names. */
export async function readSessionToken(request: NextRequest) {
  const secret = process.env.NEXTAUTH_SECRET;
  if (!secret) return null;

  const secure = useSecureAuthCookies();
  const token = await getToken({
    req: request,
    secret,
    secureCookie: secure,
    cookieName: sessionCookieName(secure),
  });
  if (token) return token;

  // Fallback for stale cookies after env/cookie setting changes.
  return getToken({
    req: request,
    secret,
    secureCookie: !secure,
    cookieName: sessionCookieName(!secure),
  });
}
