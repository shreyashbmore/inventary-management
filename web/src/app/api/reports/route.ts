import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authConfig } from "@/lib/auth/config";
import { isToday } from "@/lib/date";
import { canEditReport } from "@/lib/auth/rbac";

export async function POST(req: Request) {
  const session = await getServerSession(authConfig);
  if (!session?.user?.email) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const user = await prisma.user.findUnique({ where: { email: session.user.email } });
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const membership = await prisma.storeMembership.findFirst({ where: { userId: user.id }, include: { store: true } });
  if (!membership) return NextResponse.json({ error: "No store" }, { status: 400 });

  const role = user.role ?? "EMPLOYEE";
  const today = new Date();
  const canEdit = canEditReport(role, true, isToday(today), false);
  if (!canEdit) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  const body = await req.json();
  const cash = Number(body.cash || 0);
  const card = Number(body.card || 0);
  const finance = Number(body.finance || 0);
  const expenses = Number(body.expenses || 0);

  const total = cash + card + finance;

  const report = await prisma.dailyReport.upsert({
    where: { storeId_date: { storeId: membership.storeId, date: new Date(today.toDateString()) } },
    update: {
      cash, card, finance, expenses, total, updatedById: user.id,
    },
    create: {
      storeId: membership.storeId,
      date: new Date(today.toDateString()),
      status: "DRAFT",
      cash, card, finance, expenses, total,
      createdById: user.id,
      updatedById: user.id,
    },
  });

  return NextResponse.json({ ok: true, id: report.id });
}

