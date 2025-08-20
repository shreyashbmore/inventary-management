import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authConfig } from "@/lib/auth/config";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const session = await getServerSession(authConfig);
  if (!session?.user?.email) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const user = await prisma.user.findUnique({ where: { email: session.user.email } });
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const role = user.role ?? "EMPLOYEE";
  if (role !== "ADMIN" && role !== "COLLECTOR") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const contentType = req.headers.get("content-type") || "";
  const data = contentType.includes("application/json")
    ? await req.json()
    : Object.fromEntries((await req.formData()).entries());
  const collectedCash = Number(data.collectedCash ?? 0);
  const collectedCard = Number(data.collectedCard ?? 0);
  const collectedFinance = Number(data.collectedFinance ?? 0);
  const pickupDate = data.pickupDate ? new Date(data.pickupDate) : null;
  const commentsForDiff = (data.commentsForDiff as string | undefined) ?? null;
  const targetStoreId: string | null = data.storeId ?? null;

  // Resolve store
  let storeId: string | undefined = targetStoreId ?? undefined;
  if (!storeId) {
    const membership = await prisma.storeMembership.findFirst({ where: { userId: user.id } });
    if (!membership) return NextResponse.json({ error: "No store assigned. Pass storeId." }, { status: 400 });
    storeId = membership.storeId;
  }

  const today = new Date(new Date().toDateString());
  const existing = await prisma.dailyReport.findUnique({ where: { storeId_date: { storeId, date: today } } });
  const reportedTotal = Number(existing?.total ?? 0);
  const diff = collectedCash + collectedCard + collectedFinance - reportedTotal;

  const updated = await prisma.dailyReport.upsert({
    where: { storeId_date: { storeId, date: today } },
    update: {
      collectedCash,
      collectedCard,
      collectedFinance,
      pickupDate: pickupDate ?? undefined,
      commentsForDiff: commentsForDiff ?? undefined,
      diff,
      collectorId: user.id,
      collectedAt: new Date(),
    },
    create: {
      storeId,
      date: today,
      status: "DRAFT",
      cash: 0,
      card: 0,
      finance: 0,
      expenses: 0,
      total: 0,
      collectedCash,
      collectedCard,
      collectedFinance,
      pickupDate: pickupDate ?? undefined,
      commentsForDiff: commentsForDiff ?? undefined,
      diff,
      createdById: user.id,
      updatedById: user.id,
      collectorId: user.id,
      collectedAt: new Date(),
    },
  });

  return NextResponse.json({ ok: true, id: updated.id, diff });
}

