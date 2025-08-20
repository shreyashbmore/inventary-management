import { redirect } from "next/navigation";
import { requireRole } from "@/lib/auth/guard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { OffPosForm } from "@/components/sales/OffPosForm";
import { Table, Th, Td } from "@/components/ui/Table";

export default async function OffPosSales() {
  try {
    await requireRole(["ADMIN"]);
  } catch {
    redirect("/");
  }
  return (
    <main className="min-h-screen p-8 max-w-6xl mx-auto space-y-6">
      <h1 className="text-xl font-semibold">Off-POS Sales</h1>
      <Card>
        <CardHeader>
          <CardTitle>Add Off-POS Item</CardTitle>
        </CardHeader>
        <CardContent>
          <OffPosForm />
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Recent Off-POS Items</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <thead>
              <tr>
                <Th>Date</Th>
                <Th>Type</Th>
                <Th>Name</Th>
                <Th>IMEI</Th>
                <Th>Qty</Th>
                <Th>Price</Th>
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

