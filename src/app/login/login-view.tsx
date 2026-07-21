"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { ArrowLeft, AlertTriangle, Lock } from "lucide-react";
import { authUrlMismatchWarning } from "@/lib/auth-env";
import { AuthProvider } from "@/components/auth/auth-provider";
import { LoginForm } from "@/components/auth/login-form";

export function LoginView({
  configReady,
  configIssue = null,
  adminEmail,
}: {
  configReady: boolean;
  configIssue?: "missing" | "invalid" | null;
  adminEmail: string;
}) {
  const [urlWarning, setUrlWarning] = useState<string | null>(null);

  useEffect(() => {
    const warning = authUrlMismatchWarning(
      process.env.NEXT_PUBLIC_SITE_URL,
      window.location.origin
    );
    setUrlWarning(warning);
  }, []);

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

          {urlWarning && (
            <div className="mt-4 rounded-xl border border-amber-400/30 bg-amber-400/10 p-4 text-sm text-amber-200">
              <div className="mb-2 flex items-center gap-2 font-medium">
                <AlertTriangle className="h-4 w-4 shrink-0" />
                URL mismatch — login may fail
              </div>
              <p className="text-amber-100/90">{urlWarning}</p>
            </div>
          )}

          {!configReady && (
            <div className="mt-4 rounded-xl border border-amber-400/30 bg-amber-400/10 p-4 text-sm text-amber-200">
              <div className="mb-2 flex items-center gap-2 font-medium">
                <AlertTriangle className="h-4 w-4 shrink-0" />
                Admin auth not configured on this deployment
              </div>
              {configIssue === "invalid" ? (
                <p className="text-amber-100/90">
                  <code className="font-mono text-xs">ADMIN_PASSWORD_HASH</code> is
                  set but invalid. On Vercel it must start with{" "}
                  <code className="font-mono text-xs">$2</code> — paste the hash
                  as-is (do not escape <code className="font-mono text-xs">$</code>).
                </p>
              ) : (
                <p className="text-amber-100/90">
                  Set <code className="font-mono text-xs">ADMIN_EMAIL</code> and{" "}
                  <code className="font-mono text-xs">ADMIN_PASSWORD_HASH</code> in
                  your environment variables.
                </p>
              )}
              <p className="mt-2 text-amber-100/90">
                <strong className="text-amber-50">Vercel:</strong> Project →
                Settings → Environment Variables → Production, then redeploy.
              </p>
              <p className="mt-2 text-xs text-amber-100/80">
                Generate a hash locally:
              </p>
              <pre className="mt-2 overflow-x-auto rounded-lg bg-background/60 p-2 font-mono text-xs text-fg">
                npm run setup-admin-password &quot;YourPassword&quot;
              </pre>
              <p className="mt-2 text-xs text-amber-100/80">
                Also required on Vercel:{" "}
                <code className="font-mono">NEXTAUTH_URL</code> must match the
                exact URL in your browser (e.g.{" "}
                <code className="font-mono">https://dev.afifahmed.com</code> — no
                trailing slash), plus{" "}
                <code className="font-mono">NEXTAUTH_SECRET</code> and{" "}
                <code className="font-mono">MONGODB_URI</code>.
              </p>
            </div>
          )}

          <Suspense
            fallback={
              <div className="mt-6 h-40 animate-pulse rounded-xl bg-surface" />
            }
          >
            <LoginForm configReady={configReady} adminEmail={adminEmail} />
          </Suspense>
        </div>
      </main>
    </AuthProvider>
  );
}
