import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import type { Project } from "@/lib/types";
import { cn } from "@/lib/utils";

export function validRepoLinks(project: Project) {
  return project.repoLinks.filter((repo) => repo.url?.trim());
}

export function hasLiveLink(project: Project) {
  return Boolean(project.liveUrl?.trim());
}

export function isDesktopProject(project: Project) {
  return /electron|desktop/i.test(project.type);
}

interface ProjectLinksProps {
  project: Project;
  className?: string;
  liveVariant?: "primary" | "outline";
}

export function ProjectLinks({
  project,
  className,
  liveVariant = "primary",
}: ProjectLinksProps) {
  const repos = validRepoLinks(project);
  const live = hasLiveLink(project);
  const desktopOnly = isDesktopProject(project) && !live;

  if (repos.length === 0 && !live && !desktopOnly) return null;

  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {repos.map((repo) => (
        <a
          key={`${repo.label}-${repo.url}`}
          href={repo.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs text-fg-muted transition-colors hover:border-accent hover:text-accent"
        >
          <FaGithub className="h-3.5 w-3.5" />
          {repo.label}
        </a>
      ))}

      {live && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all",
            liveVariant === "primary"
              ? "bg-accent text-white hover:brightness-110"
              : "border border-border text-fg-muted hover:border-accent hover:text-accent"
          )}
        >
          <ExternalLink className="h-3.5 w-3.5" />
          {project.liveLabel ?? "Live"}
        </a>
      )}

      {desktopOnly && (
        <span className="inline-flex items-center rounded-full border border-border bg-background/50 px-3 py-1.5 text-xs text-fg-muted">
          Desktop install only
        </span>
      )}
    </div>
  );
}
