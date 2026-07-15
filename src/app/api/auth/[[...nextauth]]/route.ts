import NextAuth from "next-auth";
import { authOptions } from "@/lib/auth-options";

const handler = NextAuth(authOptions);

type AuthRouteContext = {
  params: Promise<{ nextauth?: string[] }>;
};

export async function GET(req: Request, context: AuthRouteContext) {
  return handler(req, context);
}

export async function POST(req: Request, context: AuthRouteContext) {
  return handler(req, context);
}

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
