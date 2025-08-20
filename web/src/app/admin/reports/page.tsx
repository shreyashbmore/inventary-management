import { redirect } from "next/navigation";
import { requireRole } from "@/lib/auth/guard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Table, Th, Td } from "@/components/ui/Table";

export default async function AdminReports() {
  try {
    await requireRole(["ADMIN"]);
  } catch {
    redirect("/");
  }
  return (
    <main className="min-h-screen p-8 max-w-6xl mx-auto space-y-6">
      <h1 className="text-xl font-semibold">Reports & Exports</h1>
      <Card>
        <CardHeader>
          <CardTitle>Filters</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="grid sm:grid-cols-6 gap-4 items-end">
            <label className="grid gap-1">
              <span className="text-sm text-gray-600">From</span>
              <Input type="date" name="from" />
            </label>
            <label className="grid gap-1">
              <span className="text-sm text-gray-600">To</span>
              <Input type="date" name="to" />
            </label>
            <label className="grid gap-1">
              <span className="text-sm text-gray-600">Store</span>
              <Input name="store" placeholder="Store code or name" />
            </label>
            <label className="grid gap-1">
              <span className="text-sm text-gray-600">Payment</span>
              <Input name="payment" placeholder="cash | card | finance" />
            </label>
            <div className="sm:col-span-2 flex gap-2">
              <Button type="button">Run</Button>
              <Button type="button" variant="secondary">Export CSV</Button>
              <Button type="button" variant="secondary">Export PDF</Button>
            </div>
          </form>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Results</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <thead>
              <tr>
                <Th>Date</Th>
                <Th>Store</Th>
                <Th>Total</Th>
                <Th>Cash</Th>
                <Th>Card</Th>
                <Th>Finance</Th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <Td colSpan={6}>Run a report to see results.</Td>
              </tr>
            </tbody>
          </Table>
        </CardContent>
      </Card>
    </main>
  );
}

