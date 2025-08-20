"use client";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { useState } from "react";

export function CollectorForm() {
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setMessage(null);
    const body = Object.fromEntries(new FormData(e.currentTarget).entries());
    const res = await fetch("/api/collector", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    setSaving(false);
    if (res.ok) setMessage("Saved successfully.");
    else setMessage("Failed to save.");
  }

  return (
    <form onSubmit={onSubmit} className="grid sm:grid-cols-3 gap-4">
      <label className="grid gap-1">
        <span className="text-sm text-gray-600">Cash Collected</span>
        <Input type="number" step="0.01" name="collectedCash" required />
      </label>
      <label className="grid gap-1">
        <span className="text-sm text-gray-600">Card Received Back</span>
        <Input type="number" step="0.01" name="collectedCard" required />
      </label>
      <label className="grid gap-1">
        <span className="text-sm text-gray-600">Finance Received Back</span>
        <Input type="number" step="0.01" name="collectedFinance" required />
      </label>
      <label className="grid gap-1 sm:col-span-3">
        <span className="text-sm text-gray-600">Pick-up Date</span>
        <Input type="date" name="pickupDate" required />
      </label>
      <label className="grid gap-1 sm:col-span-3">
        <span className="text-sm text-gray-600">Comments for Diff</span>
        <Input type="text" name="commentsForDiff" placeholder="Optional" />
      </label>
      <div className="sm:col-span-3 flex items-center gap-3">
        <Button type="submit" disabled={saving}>{saving ? "Saving..." : "Save"}</Button>
        {message && <span className="text-sm text-gray-600">{message}</span>}
      </div>
    </form>
  );
}

