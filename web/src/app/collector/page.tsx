import { redirect } from "next/navigation";
import { requireRole } from "@/lib/auth/guard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { CollectorForm } from "@/components/collector/CollectorForm";

export default async function CollectorHome() {
  try {
    await requireRole(["ADMIN", "COLLECTOR"]);
  } catch {
    redirect("/");
  }

  return (
    <main className="min-h-screen p-8 max-w-5xl mx-auto space-y-6">
      <h1 className="text-xl font-semibold">Collector Reconciliation</h1>
      <Card>
        <CardHeader>
          <CardTitle>Enter Collections</CardTitle>
        </CardHeader>
        <CardContent>
          <CollectorForm />
        </CardContent>
      </Card>
    </main>
  );
}

