"use client";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { useState } from "react";

export function UnlockedForm() {
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setMessage(null);
    const body = Object.fromEntries(new FormData(e.currentTarget).entries());
    const res = await fetch("/api/sales/unlocked", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    setSaving(false);
    if (res.ok) { setMessage("Saved."); (e.currentTarget as HTMLFormElement).reset(); }
    else setMessage("Failed.");
  }
  return (
    <form onSubmit={onSubmit} className="grid sm:grid-cols-5 gap-4 items-end">
      <label className="grid gap-1">
        <span className="text-sm text-gray-600">Date</span>
        <Input type="date" name="date" required />
      </label>
      <label className="grid gap-1">
        <span className="text-sm text-gray-600">Model</span>
        <Input name="model" required />
      </label>
      <label className="grid gap-1">
        <span className="text-sm text-gray-600">IMEI</span>
        <Input name="imei" required />
      </label>
      <label className="grid gap-1">
        <span className="text-sm text-gray-600">Cost</span>
        <Input type="number" step="0.01" name="cost" required />
      </label>
      <label className="grid gap-1">
        <span className="text-sm text-gray-600">Sold Price</span>
        <Input type="number" step="0.01" name="soldPrice" required />
      </label>
      <div className="sm:col-span-5 flex items-center gap-3">
        <Button type="submit" disabled={saving}>{saving ? "Saving..." : "Save"}</Button>
        {message && <span className="text-sm text-gray-600">{message}</span>}
      </div>
    </form>
  );
}

