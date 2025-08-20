import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authConfig } from "@/lib/auth/config";
import Link from "next/link";

export default async function Home() {
  const session = await getServerSession(authConfig);
  if (!session) redirect("/login");

  const role = (session.user as { role?: string })?.role ?? "EMPLOYEE";

  return (
    <main className="min-h-screen p-8 max-w-5xl mx-auto space-y-8">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Dashboard</h1>
          <p className="text-sm text-gray-500">Signed in as {session.user?.email} • Role: {role}</p>
        </div>
        <Link className="text-sm underline" href="/api/auth/signout">Sign out</Link>
      </header>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <a className="block border rounded p-4 hover:bg-gray-50" href="/reports">
          <h3 className="font-medium">Daily Reports</h3>
          <p className="text-sm text-gray-500">Enter today’s report and view history.</p>
        </a>
        {(role === "COLLECTOR" || role === "ADMIN") && (
          <a className="block border rounded p-4 hover:bg-gray-50" href="/collector">
            <h3 className="font-medium">Cash Collection</h3>
            <p className="text-sm text-gray-500">Verify and record collected cash/card/finance.</p>
          </a>
        )}
        {role === "ADMIN" && (
          <a className="block border rounded p-4 hover:bg-gray-50" href="/admin/fields">
            <h3 className="font-medium">Field Management</h3>
            <p className="text-sm text-gray-500">Configure required/optional fields.</p>
          </a>
        )}
        {role === "ADMIN" && (
          <a className="block border rounded p-4 hover:bg-gray-50" href="/admin/reports">
            <h3 className="font-medium">Reports & Exports</h3>
            <p className="text-sm text-gray-500">Day/Week/Month by store and payment type.</p>
          </a>
        )}
        {role === "ADMIN" && (
          <a className="block border rounded p-4 hover:bg-gray-50" href="/sales/unlocked">
            <h3 className="font-medium">Unlocked Phone Sales</h3>
            <p className="text-sm text-gray-500">Track model, IMEI, cost, price, profit.</p>
          </a>
        )}
        {role === "ADMIN" && (
          <a className="block border rounded p-4 hover:bg-gray-50" href="/sales/off-pos">
            <h3 className="font-medium">Off-POS Sales</h3>
            <p className="text-sm text-gray-500">Phones/accessories sold outside POS with IMEI.</p>
          </a>
        )}
      </section>
    </main>
  );
}
