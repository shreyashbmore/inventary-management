"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function NewReportPage() {
  const router = useRouter();
  const [cash, setCash] = useState(0);
  const [card, setCard] = useState(0);
  const [finance, setFinance] = useState(0);
  const [expenses, setExpenses] = useState(0);
  const total = cash + card + finance;

  async function submit() {
    const res = await fetch("/api/reports", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cash, card, finance, expenses }),
    });
    if (res.ok) router.push("/reports");
  }

  return (
    <main className="min-h-screen p-8 max-w-2xl mx-auto space-y-6">
      <h1 className="text-xl font-semibold">New Daily Report</h1>
      <div className="grid gap-4">
        <label className="grid gap-1">
          <span>Cash</span>
          <input className="border rounded p-2" type="number" value={cash} onChange={(e) => setCash(parseFloat(e.target.value) || 0)} />
        </label>
        <label className="grid gap-1">
          <span>Card</span>
          <input className="border rounded p-2" type="number" value={card} onChange={(e) => setCard(parseFloat(e.target.value) || 0)} />
        </label>
        <label className="grid gap-1">
          <span>Finance</span>
          <input className="border rounded p-2" type="number" value={finance} onChange={(e) => setFinance(parseFloat(e.target.value) || 0)} />
        </label>
        <label className="grid gap-1">
          <span>Expenses</span>
          <input className="border rounded p-2" type="number" value={expenses} onChange={(e) => setExpenses(parseFloat(e.target.value) || 0)} />
        </label>
        <div>Total (Cash + Card + Finance): <b>{total.toFixed(2)}</b></div>
        <button className="bg-black text-white px-4 py-2 rounded" onClick={submit}>Save</button>
      </div>
    </main>
  );
}

