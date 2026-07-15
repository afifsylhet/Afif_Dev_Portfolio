import Link from "next/link";
import { dashboardNav } from "@/lib/dashboard-nav";
import { SeedButton } from "@/components/dashboard/seed-button";
import { getDbStatus } from "@/lib/db/ensure-seeded";

const statKeys: Record<string, keyof Awaited<ReturnType<typeof getDbStatus>>> = {
  projects: "projects",
  testimonials: "testimonials",
  skills: "skills",
  certifications: "certifications",
  messages: "messages",
};

export default async function DashboardOverview() {
  const stats = await getDbStatus();
  const modules = dashboardNav.filter((item) => !item.exact);

  return (
    <div>
      {!stats.ok && (
        <div className="mb-6 rounded-2xl border border-amber-400/30 bg-amber-400/10 p-4 text-sm text-amber-200">
          Could not connect to MongoDB. Check{" "}
          <code className="font-mono">MONGODB_URI</code> in{" "}
          <code className="font-mono">.env</code>. The public site falls back to
          seed data and dashboard edits won&apos;t persist.
        </div>
      )}

      <p className="mb-6 text-sm text-fg-muted">
        Choose a module below to manage content, or use the sidebar on the left.
      </p>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {modules.map((item) => {
          const Icon = item.icon;
          const statKey = statKeys[item.href.split("/").pop() ?? ""];
          const value =
            stats.ok && statKey && statKey in stats
              ? (stats[statKey as keyof typeof stats] as number)
              : null;

          return (
            <Link
              key={item.href}
              href={item.href}
              className="group rounded-2xl border border-border bg-surface/40 p-5 transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:bg-surface/60"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </span>
                {item.href === "/dashboard/messages" &&
                  stats.ok &&
                  stats.unread > 0 && (
                    <span className="rounded-full bg-accent px-2 py-0.5 text-[10px] font-medium text-white">
                      {stats.unread} new
                    </span>
                  )}
                {item.href === "/dashboard/resume" && stats.ok && stats.hasResume && (
                  <span className="rounded-full bg-success/20 px-2 py-0.5 text-[10px] font-medium text-success">
                    Active
                  </span>
                )}
              </div>
              <p className="mt-4 font-display text-lg font-bold text-fg group-hover:text-accent">
                {value !== null ? value : "Open"}
              </p>
              <p className="text-xs text-fg-muted">{item.label}</p>
            </Link>
          );
        })}
      </div>

      <div className="mt-8 rounded-2xl border border-border bg-surface/40 p-6">
        <h3 className="font-display text-lg font-semibold text-fg">
          Seed the database
        </h3>
        <p className="mt-1 max-w-xl text-sm text-fg-muted">
          Empty collections are seeded automatically on your first dashboard
          visit. Use these buttons if you need to fill gaps or reset everything.
        </p>
        <div className="mt-4">
          <SeedButton />
        </div>
      </div>
    </div>
  );
}
