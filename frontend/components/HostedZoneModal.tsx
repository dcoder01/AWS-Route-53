"use client";

import { FormEvent, useEffect, useState } from "react";
import { HostedZone, HostedZonePayload } from "@/types/hostedZone";

export default function HostedZoneModal({
  zone,
  onClose,
  onSave,
  busy,
}: {
  zone?: HostedZone | null;
  onClose: () => void;
  onSave: (value: HostedZonePayload) => Promise<void>;
  busy?: boolean;
}) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  useEffect(() => {
    setName(zone?.name ?? "");
    setDescription(zone?.description ?? "");
  }, [zone]);
  const submit = async (event: FormEvent) => {
    event.preventDefault();
    await onSave({ name: name.trim(), description: description.trim() });
  };
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 p-4"
      role="dialog"
      aria-modal="true"
    >
      <form
        onSubmit={submit}
        className="w-full max-w-lg rounded-lg bg-white p-6 shadow-xl"
      >
        <h2 className="text-lg font-semibold">
          {zone ? "Edit hosted zone" : "Create hosted zone"}
        </h2>
        <label className="mt-5 block text-sm font-medium">
          Domain name
          <input
            autoFocus
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="example.com"
            className="mt-1 w-full rounded border border-slate-300 px-3 py-2 outline-none focus:border-blue-600"
          />
        </label>
        <label className="mt-4 block text-sm font-medium">
          Description
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Optional description"
            rows={3}
            className="mt-1 w-full rounded border border-slate-300 px-3 py-2 outline-none focus:border-blue-600"
          />
        </label>
        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={busy}
            className="rounded border border-slate-300 px-4 py-2 text-sm hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            disabled={busy || !name.trim()}
            className="rounded bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800 disabled:opacity-60"
          >
            {busy ? "Saving…" : "Save"}
          </button>
        </div>
      </form>
    </div>
  );
}
