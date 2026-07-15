import type { Metadata } from "next";
import { LoginView } from "./login-view";

export const metadata: Metadata = {
  title: "Admin Login",
  robots: { index: false, follow: false },
};

/** Skip static prerender — next-auth SessionProvider breaks build-time SSG. */
export const dynamic = "force-dynamic";

function authConfigReady() {
  const hash =
    process.env.ADMIN_PASSWORD_HASH?.trim().replace(/^["']|["']$/g, "") ?? "";
  return Boolean(process.env.ADMIN_EMAIL?.trim() && hash.startsWith("$2"));
}

export default function LoginPage() {
  return (
    <LoginView
      configReady={authConfigReady()}
      adminEmail={process.env.ADMIN_EMAIL?.trim() ?? ""}
    />
  );
}
