"use client";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { useState } from "react";

export function OffPosForm() {
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setMessage(null);
    const body = Object.fromEntries(new FormData(e.currentTarget).entries());
    const res = await fetch("/api/sales/off-pos", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    setSaving(false);
    if (res.ok) { setMessage("Saved."); (e.currentTarget as HTMLFormElement).reset(); }
    else setMessage("Failed.");
  }
  return (
    <form onSubmit={onSubmit} className="grid sm:grid-cols-6 gap-4 items-end">
      <label className="grid gap-1">
        <span className="text-sm text-gray-600">Date</span>
        <Input type="date" name="date" required />
      </label>
      <label className="grid gap-1">
        <span className="text-sm text-gray-600">Type</span>
        <Input name="itemType" placeholder="PHONE | ACCESSORY" required />
      </label>
      <label className="grid gap-1">
        <span className="text-sm text-gray-600">Name</span>
        <Input name="name" required />
      </label>
      <label className="grid gap-1">
        <span className="text-sm text-gray-600">IMEI</span>
        <Input name="imei" />
      </label>
      <label className="grid gap-1">
        <span className="text-sm text-gray-600">Qty</span>
        <Input type="number" name="quantity" defaultValue={1} min={1} required />
      </label>
      <label className="grid gap-1">
        <span className="text-sm text-gray-600">Price</span>
        <Input type="number" step="0.01" name="price" required />
      </label>
      <div className="sm:col-span-6 flex items-center gap-3">
        <Button type="submit" disabled={saving}>{saving ? "Saving..." : "Save"}</Button>
        {message && <span className="text-sm text-gray-600">{message}</span>}
      </div>
    </form>
  );
}

