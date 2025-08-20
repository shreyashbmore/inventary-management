import { redirect } from "next/navigation";
import { requireSession } from "@/lib/auth/guard";
import Link from "next/link";

export default async function ReportsHome() {
  try {
    await requireSession();
  } catch {
    redirect("/login");
  }

  return (
    <main className="min-h-screen p-8 max-w-4xl mx-auto space-y-6">
      <h1 className="text-xl font-semibold">Daily Reports</h1>
      <div className="space-y-3">
        <Link className="underline" href="/reports/new">Create today’s report</Link>
        <div className="text-sm text-gray-500">History view coming next.</div>
      </div>
    </main>
  );
}

