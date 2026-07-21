import type { Metadata } from "next";
import { LoginView } from "./login-view";
import { isAdminAuthConfigured } from "@/lib/auth-env";

export const metadata: Metadata = {
  title: "Admin Login",
  robots: { index: false, follow: false },
};

/** Skip static prerender — next-auth SessionProvider breaks build-time SSG. */
export const dynamic = "force-dynamic";

export default function LoginPage() {
  const auth = isAdminAuthConfigured();

  return (
    <LoginView
      configReady={auth.ready}
      configIssue={auth.issue}
      adminEmail={auth.email}
    />
  );
}
