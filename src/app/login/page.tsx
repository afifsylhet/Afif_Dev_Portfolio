import Link from "next/link";
import type { Metadata } from "next";
import { Suspense } from "react";
import { ArrowLeft, AlertTriangle, Lock } from "lucide-react";
import { AuthProvider } from "@/components/auth/auth-provider";
import { LoginForm } from "@/components/auth/login-form";

export const metadata: Metadata = {
  title: "Admin Login",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

function authConfigReady() {
  const hash = process.env.ADMIN_PASSWORD_HASH?.trim().replace(/^["']|["']$/g, "") ?? "";
  return Boolean(process.env.ADMIN_EMAIL?.trim() && hash.startsWith("$2"));
}

export default function LoginPage() {
  const ready = authConfigReady();
  const adminEmail = process.env.ADMIN_EMAIL?.trim() ?? "";

  return (
    <AuthProvider>
      <main className="flex min-h-screen items-center justify-center px-6">
        <div className="w-full max-w-sm rounded-2xl border border-border bg-surface/40 p-8">
          <Link
            href="/"
            className="mb-6 inline-flex items-center gap-2 text-sm text-fg-muted transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" /> Back to site
          </Link>

          <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-accent-soft text-accent">
            <Lock className="h-5 w-5" />
          </div>
          <h1 className="font-display text-2xl font-bold text-fg">Admin access</h1>
          <p className="mt-2 text-sm text-fg-muted">
            Sign in to manage projects, testimonials, skills and messages.
          </p>

          {!ready && (
            <div className="mt-4 rounded-xl border border-amber-400/30 bg-amber-400/10 p-4 text-sm text-amber-200">
              <div className="mb-2 flex items-center gap-2 font-medium">
                <AlertTriangle className="h-4 w-4 shrink-0" />
                Admin password not configured
              </div>
              <p className="text-amber-100/90">
                <code className="font-mono text-xs">ADMIN_PASSWORD_HASH</code> is
                empty in <code className="font-mono text-xs">.env</code>. Run in
                your terminal:
              </p>
              <pre className="mt-2 overflow-x-auto rounded-lg bg-background/60 p-2 font-mono text-xs text-fg">
                npm run setup-admin-password &quot;YourPassword&quot;
              </pre>
              <p className="mt-2 text-xs text-amber-100/80">
                Then restart the dev server and sign in with{" "}
                <code className="font-mono">ADMIN_EMAIL</code> + that password.
              </p>
            </div>
          )}

          <Suspense fallback={<div className="mt-6 h-40 animate-pulse rounded-xl bg-surface" />}>
            <LoginForm configReady={ready} adminEmail={adminEmail} />
          </Suspense>
        </div>
      </main>
    </AuthProvider>
  );
}
