import { getServerSession } from "next-auth";
import { authConfig } from "@/lib/auth/config";

export type SessionWithRole = Awaited<ReturnType<typeof getServerSession>> & {
  user?: { role?: "ADMIN" | "EMPLOYEE" | "COLLECTOR"; email?: string | null };
};

export async function requireSession(): Promise<SessionWithRole> {
  const session = (await getServerSession(authConfig)) as SessionWithRole;
  if (!session) throw new Error("UNAUTHENTICATED");
  return session;
}

export async function requireRole(roles: ("ADMIN" | "EMPLOYEE" | "COLLECTOR")[]): Promise<SessionWithRole> {
  const session = await requireSession();
  const role = session.user?.role ?? "EMPLOYEE";
  if (!roles.includes(role)) throw new Error("FORBIDDEN");
  return session;
}

