import Link from "next/link";
import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthProvider } from "@/components/auth/auth-provider";
import { SignOutButton } from "@/components/auth/sign-out-button";
import { DashboardSidebar } from "@/components/dashboard/sidebar";
import { DashboardToast } from "@/components/dashboard/dashboard-toast";
import { requireAdmin } from "@/lib/admin-guard";
import { ensureDbSeeded } from "@/lib/db/ensure-seeded";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  robots: { index: false, follow: false },
};

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await requireAdmin();
  await ensureDbSeeded();

  return (
    <AuthProvider>
      <Suspense fallback={null}>
        <DashboardToast />
      </Suspense>
      <div className="mx-auto min-h-screen max-w-[1280px] px-4 py-6 sm:px-6 lg:px-8">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              Admin CMS
            </p>
            <h1 className="mt-0.5 font-display text-2xl font-bold text-fg">
              Dashboard
            </h1>
          </div>
          <div className="flex items-center gap-2">
            {session?.user?.email && (
              <span className="hidden text-sm text-fg-muted sm:inline">
                {session.user.email}
              </span>
            )}
            <Link
              href="/"
              className="rounded-full border border-border px-4 py-2 text-sm text-fg-muted transition-colors hover:border-accent hover:text-accent"
            >
              View site
            </Link>
            <SignOutButton />
          </div>
        </header>

        <div className="mt-6 gap-6 lg:grid lg:grid-cols-[220px_1fr]">
          <aside className="mb-6 lg:mb-0">
            <DashboardSidebar />
          </aside>
          <main className="min-w-0">{children}</main>
        </div>
      </div>
    </AuthProvider>
  );
}
