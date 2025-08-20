import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authConfig } from "@/lib/auth/config";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const session = await getServerSession(authConfig);
  if (!session?.user?.email) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const user = await prisma.user.findUnique({ where: { email: session.user.email } });
  if (!user || (user.role ?? "EMPLOYEE") !== "ADMIN") return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const data = await req.json();
  const created = await prisma.fieldDefinition.create({
    data: {
      key: data.key,
      label: data.label,
      group: data.group,
      type: data.type,
      required: false,
      isActive: true,
      orderIndex: 0,
      description: null,
    },
  });
  return NextResponse.json({ ok: true, id: created.id });
}

