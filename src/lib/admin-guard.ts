import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth-options";

/** Ensure an admin session exists in a Server Action / RSC; redirect if not. */
export async function requireAdmin() {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    redirect("/login?from=/dashboard");
  }
  return session;
}

/** Assert admin in a Server Action, throwing instead of redirecting. */
export async function assertAdmin() {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    throw new Error("Unauthorized");
  }
  return session;
}
