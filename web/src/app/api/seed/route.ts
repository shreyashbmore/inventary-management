import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { hash } from "bcrypt";

export async function POST() {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  // Idempotent seed for initial admin and a demo store
  const adminEmail = "admin@example.com";
  const password = await hash("Admin123!", 10);
  const admin = await prisma.user.upsert({
    where: { email: adminEmail },
    update: { role: "ADMIN" },
    create: { email: adminEmail, name: "Admin", passwordHash: password, role: "ADMIN" },
  });
  const store = await prisma.store.upsert({
    where: { code: "HQ" },
    update: {},
    create: { name: "Headquarters", code: "HQ" },
  });
  await prisma.storeMembership.upsert({
    where: { userId_storeId: { userId: admin.id, storeId: store.id } },
    update: { role: "ADMIN" },
    create: { userId: admin.id, storeId: store.id, role: "ADMIN" },
  });

  return NextResponse.json({ ok: true });
}

