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
  const membership = await prisma.storeMembership.findFirst({ where: { userId: user.id } });
  if (!membership) return NextResponse.json({ error: "No store membership" }, { status: 400 });

  const created = await prisma.offPosSale.create({
    data: {
      storeId: membership.storeId,
      date: new Date(data.date),
      itemType: data.itemType,
      name: data.name,
      imei: data.imei ?? null,
      quantity: Number(data.quantity ?? 1),
      price: data.price,
      createdById: user.id,
      updatedById: user.id,
    },
  });
  return NextResponse.json({ ok: true, id: created.id });
}

