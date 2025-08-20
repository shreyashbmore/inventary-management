import { redirect } from "next/navigation";
import { requireRole } from "@/lib/auth/guard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { UnlockedForm } from "@/components/sales/UnlockedForm";
import { Table, Th, Td } from "@/components/ui/Table";

export default async function UnlockedSales() {
  try {
    await requireRole(["ADMIN"]);
  } catch {
    redirect("/");
  }
  return (
    <main className="min-h-screen p-8 max-w-6xl mx-auto space-y-6">
      <h1 className="text-xl font-semibold">Unlocked Phone Sales</h1>
      <Card>
        <CardHeader>
          <CardTitle>Add Sale</CardTitle>
        </CardHeader>
        <CardContent>
          <UnlockedForm />
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Recent Sales</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <thead>
              <tr>
                <Th>Date</Th>
                <Th>Model</Th>
                <Th>IMEI</Th>
                <Th>Cost</Th>
                <Th>Sold Price</Th>
                <Th>Profit</Th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <Td colSpan={6}>List view wiring pending.</Td>
              </tr>
            </tbody>
          </Table>
        </CardContent>
      </Card>
    </main>
  );
}

