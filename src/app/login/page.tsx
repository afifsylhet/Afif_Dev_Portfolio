import type { Metadata } from "next";
import { LoginView } from "./login-view";

export const metadata: Metadata = {
  title: "Admin Login",
  robots: { index: false, follow: false },
};

/** Skip static prerender — next-auth SessionProvider breaks build-time SSG. */
export const dynamic = "force-dynamic";

function getAuthConfig() {
  const email = process.env.ADMIN_EMAIL?.trim() ?? "";
  const hash =
    process.env.ADMIN_PASSWORD_HASH?.trim().replace(/^["']|["']$/g, "") ?? "";

  if (!email || !hash) {
    return { ready: false, email, issue: "missing" as const };
  }
  if (!hash.startsWith("$2")) {
    return { ready: false, email, issue: "invalid" as const };
  }
  return { ready: true, email, issue: null };
}

export default function LoginPage() {
  const auth = getAuthConfig();

  return (
    <LoginView
      configReady={auth.ready}
      configIssue={auth.issue}
      adminEmail={auth.email}
    />
  );
}
