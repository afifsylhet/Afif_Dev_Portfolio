import { cn } from "@/lib/utils";

interface ProjectCoverProps {
  title: string;
  type: string;
  image?: string;
  className?: string;
}

export function ProjectCover({
  title,
  type,
  image,
  className,
}: ProjectCoverProps) {
  const src = image?.trim();

  return (
    <div
      className={cn(
        "relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-accent/15 to-accent-2/10",
        className
      )}
    >
      {src ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={`${title} preview`}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-background/10 to-transparent" />
        </>
      ) : (
        <div className="flex h-full items-center justify-center px-6">
          <span className="text-center font-display text-2xl font-bold text-fg/80">
            {title}
          </span>
        </div>
      )}

      <span className="absolute right-3 top-3 rounded-full bg-background/70 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide text-fg-muted backdrop-blur">
        {type}
      </span>
    </div>
  );
}
