"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import toast from "react-hot-toast";
import { ArrowLeft, Edit3, Plus, Search, Trash2 } from "lucide-react";
import AppLayout from "@/components/AppLayout";
import DeleteDialog from "@/components/DeleteDialog";
import api from "@/services/api";
import {
  createDNSRecord,
  deleteDNSRecord,
  getDNSRecords,
  updateDNSRecord,
} from "@/services/dnsRecord";
import { DNSRecord, DNSRecordPayload } from "@/types/dnsRecord";
import { HostedZone } from "@/types/hostedZone";

const RECORD_TYPES = [
  "A",
  "AAAA",
  "CNAME",
  "TXT",
  "MX",
  "NS",
  "PTR",
  "SRV",
  "CAA",
];
const emptyRecord: DNSRecordPayload = {
  name: "",
  type: "A",
  value: "",
  ttl: 300,
};

function RecordModal({
  record,
  busy,
  onClose,
  onSave,
}: {
  record: DNSRecord | null;
  busy: boolean;
  onClose: () => void;
  onSave: (record: DNSRecordPayload) => Promise<void>;
}) {
  const [form, setForm] = useState<DNSRecordPayload>(
    record
      ? {
          name: record.name,
          type: record.type,
          value: record.value,
          ttl: record.ttl,
        }
      : emptyRecord,
  );

  async function submit(event: FormEvent) {
    event.preventDefault();
    await onSave({ ...form, name: form.name.trim(), value: form.value.trim() });
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 p-4"
      role="dialog"
      aria-modal="true"
    >
      <form
        onSubmit={submit}
        className="w-full max-w-xl rounded-lg bg-white p-6 shadow-xl"
      >
        <h2 className="text-lg font-semibold">
          {record ? "Edit DNS record" : "Create DNS record"}
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-medium">
            Record name
            <input
              required
              value={form.name}
              onChange={(event) =>
                setForm({ ...form, name: event.target.value })
              }
              placeholder="www.example.com"
              className="mt-1 w-full rounded border border-slate-300 px-3 py-2"
            />
          </label>
          <label className="text-sm font-medium">
            Type
            <select
              value={form.type}
              onChange={(event) =>
                setForm({ ...form, type: event.target.value })
              }
              className="mt-1 w-full rounded border border-slate-300 px-3 py-2"
            >
              {RECORD_TYPES.map((type) => (
                <option key={type}>{type}</option>
              ))}
            </select>
          </label>
          <label className="text-sm font-medium sm:col-span-2">
            Value
            <input
              required
              value={form.value}
              onChange={(event) =>
                setForm({ ...form, value: event.target.value })
              }
              placeholder="192.0.2.1"
              className="mt-1 w-full rounded border border-slate-300 px-3 py-2"
            />
          </label>
          <label className="text-sm font-medium">
            TTL (seconds)
            <input
              required
              min="1"
              type="number"
              value={form.ttl}
              onChange={(event) =>
                setForm({ ...form, ttl: Number(event.target.value) })
              }
              className="mt-1 w-full rounded border border-slate-300 px-3 py-2"
            />
          </label>
        </div>
        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded border border-slate-300 px-4 py-2 text-sm"
          >
            Cancel
          </button>
          <button
            disabled={busy}
            className="rounded bg-blue-700 px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
          >
            {busy ? "Saving…" : "Save record"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default function DNSRecordsPage() {
  const { zoneId: zoneIdParam } = useParams<{ zoneId: string }>();
  const zoneId = Number(zoneIdParam);
  const [zone, setZone] = useState<HostedZone | null>(null);
  const [records, setRecords] = useState<DNSRecord[]>([]);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [recordToEdit, setRecordToEdit] = useState<
    DNSRecord | null | undefined
  >();
  const [recordToDelete, setRecordToDelete] = useState<DNSRecord | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  async function loadRecords(searchTerm = search) {
    if (!Number.isInteger(zoneId) || zoneId < 1) return;
    setIsLoading(true);
    try {
      const [zoneResponse, dnsRecords] = await Promise.all([
        api.get<HostedZone>(`/hosted-zones/${zoneId}`),
        getDNSRecords(zoneId, searchTerm || undefined),
      ]);
      setZone(zoneResponse.data);
      setRecords(dnsRecords);
    } catch {
      toast.error("Could not load this hosted zone");
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    void loadRecords();
  }, [zoneId]);

  async function saveRecord(record: DNSRecordPayload) {
    setIsSaving(true);
    try {
      if (recordToEdit) {
        await updateDNSRecord(recordToEdit.id, record);
        toast.success("Record updated");
      } else {
        await createDNSRecord(zoneId, record);
        toast.success("Record created");
      }
      setRecordToEdit(undefined);
      await loadRecords();
    } catch {
      toast.error("Could not save the record");
    } finally {
      setIsSaving(false);
    }
  }

  async function confirmDelete() {
    if (!recordToDelete) return;
    setIsSaving(true);
    try {
      await deleteDNSRecord(recordToDelete.id);
      toast.success("Record deleted");
      setRecordToDelete(null);
      await loadRecords();
    } catch {
      toast.error("Could not delete the record");
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <AppLayout>
      <div className="mx-auto max-w-6xl">
        <Link
          href="/hosted-zones"
          className="mb-4 inline-flex items-center gap-1 text-sm text-blue-700 hover:underline"
        >
          <ArrowLeft size={16} />
          Hosted zones
        </Link>
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">
              {zone?.name ?? "DNS records"}
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Create and manage DNS records for this hosted zone.
            </p>
          </div>
          <button
            onClick={() => setRecordToEdit(null)}
            className="inline-flex items-center gap-2 rounded bg-blue-700 px-4 py-2 text-sm font-medium text-white"
          >
            <Plus size={17} />
            Create record
          </button>
        </div>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            void loadRecords();
          }}
          className="mb-5 flex max-w-lg gap-2"
        >
          <div className="relative flex-1">
            <Search
              size={17}
              className="absolute left-3 top-2.5 text-slate-400"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search name, type, or value"
              className="w-full rounded border border-slate-300 py-2 pl-9 pr-3 text-sm"
            />
          </div>
          <button className="rounded border border-slate-300 px-4 text-sm">
            Search
          </button>
        </form>
        {isLoading ? (
          <div className="rounded bg-white p-10 text-center text-slate-500">
            Loading records…
          </div>
        ) : (
          <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white shadow-sm">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-3">Name</th>
                  <th className="px-5 py-3">Type</th>
                  <th className="px-5 py-3">Value</th>
                  <th className="px-5 py-3">TTL</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {records.length ? (
                  records.map((record) => (
                    <tr key={record.id}>
                      <td className="px-5 py-4 font-medium">{record.name}</td>
                      <td className="px-5 py-4">{record.type}</td>
                      <td className="px-5 py-4 text-slate-600">
                        {record.value}
                      </td>
                      <td className="px-5 py-4 text-slate-600">{record.ttl}</td>
                      <td className="px-5 py-4">
                        <div className="flex justify-end gap-3">
                          <button
                            aria-label={`Edit ${record.name}`}
                            onClick={() => setRecordToEdit(record)}
                            className="text-slate-600 hover:text-blue-700"
                          >
                            <Edit3 size={17} />
                          </button>
                          <button
                            aria-label={`Delete ${record.name}`}
                            onClick={() => setRecordToDelete(record)}
                            className="text-slate-600 hover:text-red-600"
                          >
                            <Trash2 size={17} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="p-10 text-center text-slate-500">
                      No records found for this hosted zone.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
      {recordToEdit !== undefined && (
        <RecordModal
          record={recordToEdit}
          busy={isSaving}
          onClose={() => setRecordToEdit(undefined)}
          onSave={saveRecord}
        />
      )}
      {recordToDelete && (
        <DeleteDialog
          title="Delete DNS record?"
          message={`Delete the ${recordToDelete.type} record named ${recordToDelete.name}?`}
          onCancel={() => setRecordToDelete(null)}
          onConfirm={confirmDelete}
          busy={isSaving}
        />
      )}
    </AppLayout>
  );
}
