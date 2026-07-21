/** Safe internal redirect target after login (blocks open redirects). */
export function safeAuthCallback(raw: string | null, fallback = "/dashboard"): string {
  if (!raw || !raw.startsWith("/") || raw.startsWith("//")) {
    return fallback;
  }
  return raw;
}

/** Match next-auth getToken() — must stay in sync with session cookie names. */
export function useSecureAuthCookies(): boolean {
  if (process.env.NEXTAUTH_URL?.startsWith("https://")) return true;
  if (process.env.NEXTAUTH_URL?.startsWith("http://")) return false;
  return process.env.NODE_ENV === "production" || !!process.env.VERCEL;
}

export function sessionCookieName(secure = useSecureAuthCookies()): string {
  return secure
    ? "__Secure-next-auth.session-token"
    : "next-auth.session-token";
}

/** User-facing message for ?error= on the login page. */
export function loginErrorMessage(code: string | null): string | null {
  if (!code) return null;
  if (code === "CredentialsSignin") return "Invalid email or password.";
  if (code === "Configuration") {
    return "Admin auth is not configured on this deployment. Check ADMIN_EMAIL, ADMIN_PASSWORD_HASH, and NEXTAUTH_SECRET on Vercel, then redeploy.";
  }
  return "Sign in failed. Verify NEXTAUTH_URL matches your browser URL exactly (e.g. https://dev.afifahmed.com), then try again.";
}

/** Read admin bcrypt hash from env — strips quotes; local .env may use \\$ escapes. */
export function readAdminPasswordHash(): string {
  const raw = process.env.ADMIN_PASSWORD_HASH?.trim().replace(/^["']|["']$/g, "") ?? "";
  return raw.replace(/\\\$/g, "$");
}

export function readAdminEmail(): string {
  return process.env.ADMIN_EMAIL?.trim().toLowerCase() ?? "";
}

export function isAdminAuthConfigured(): {
  ready: boolean;
  email: string;
  issue: "missing" | "invalid" | null;
} {
  const email = readAdminEmail();
  const hash = readAdminPasswordHash();

  if (!email || !hash) {
    return { ready: false, email, issue: "missing" };
  }
  if (!hash.startsWith("$2")) {
    return { ready: false, email, issue: "invalid" };
  }
  return { ready: true, email, issue: null };
}

/** Production login fails when NEXTAUTH_URL origin ≠ browser origin. */
export function authUrlMismatchWarning(siteUrl: string | undefined, browserOrigin: string): string | null {
  if (!siteUrl?.trim()) return null;
  try {
    const configured = new URL(siteUrl.trim()).origin;
    if (configured !== browserOrigin) {
      return `This site is open at ${browserOrigin}, but NEXT_PUBLIC_SITE_URL / NEXTAUTH_URL is set to ${configured}. Update both env vars on Vercel to match the URL you use in the browser, then redeploy.`;
    }
  } catch {
    return null;
  }
  return null;
}
