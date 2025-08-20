import { redirect } from "next/navigation";
import { requireRole } from "@/lib/auth/guard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default async function AdminFields() {
  try {
    await requireRole(["ADMIN"]);
  } catch {
    redirect("/");
  }
  return (
    <main className="min-h-screen p-8 max-w-6xl mx-auto space-y-6">
      <h1 className="text-xl font-semibold">Field Management</h1>
      <Card>
        <CardHeader>
          <CardTitle>Add Field</CardTitle>
        </CardHeader>
        <CardContent>
          <form action="/api/admin/fields" method="post" className="grid sm:grid-cols-4 gap-4 items-end">
            <label className="grid gap-1">
              <span className="text-sm text-gray-600">Key</span>
              <Input name="key" placeholder="e.g., xReportTotal" required />
            </label>
            <label className="grid gap-1">
              <span className="text-sm text-gray-600">Label</span>
              <Input name="label" placeholder="Display label" required />
            </label>
            <label className="grid gap-1">
              <span className="text-sm text-gray-600">Group</span>
              <Input name="group" placeholder="EMPLOYEE | XREPORT | COLLECTOR | MOBILE_SALES | METRICS" required />
            </label>
            <label className="grid gap-1">
              <span className="text-sm text-gray-600">Type</span>
              <Input name="type" placeholder="DECIMAL | INTEGER | STRING | DATE" required />
            </label>
            <div className="sm:col-span-4">
              <Button type="submit">Create</Button>
            </div>
          </form>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Fields</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-sm text-gray-500">Field list UI to manage order, required, and active will be implemented.</div>
        </CardContent>
      </Card>
    </main>
  );
}

