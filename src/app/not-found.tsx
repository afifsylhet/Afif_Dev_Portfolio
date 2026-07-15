import Link from "next/link";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-sm uppercase tracking-widest text-accent">
        404
      </p>
      <h1 className="mt-3 font-display text-4xl font-bold text-fg sm:text-5xl">
        Page not found
      </h1>
      <p className="mt-4 max-w-md text-fg-muted">
        The page you&apos;re looking for doesn&apos;t exist or may have moved.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-white transition-all hover:brightness-110"
      >
        <Home className="h-4 w-4" /> Back home
      </Link>
    </main>
  );
}
