"use client";

import Link from "next/link";
import { Edit3, Trash2 } from "lucide-react";
import { HostedZone } from "@/types/hostedZone";

export default function HostedZoneTable({
  zones,
  onEdit,
  onDelete,
}: {
  zones: HostedZone[];
  onEdit: (zone: HostedZone) => void;
  onDelete: (zone: HostedZone) => void;
}) {
  if (!zones.length)
    return (
      <div className="rounded-lg border border-dashed border-slate-300 bg-white p-12 text-center text-slate-500">
        No hosted zones found. Create one to get started.
      </div>
    );
  return (
    <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white shadow-sm">
      <table className="min-w-full text-left text-sm">
        <thead className="bg-slate-50 text-xs uppercase text-slate-500">
          <tr>
            <th className="px-5 py-3">Domain name</th>
            <th className="px-5 py-3">Description</th>
            <th className="px-5 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">
          {zones.map((zone) => (
            <tr key={zone.id} className="hover:bg-slate-50">
              <td className="px-5 py-4 font-medium text-blue-700">
                <Link href={`/hosted-zones/${zone.id}`}>{zone.name}</Link>
              </td>
              <td className="px-5 py-4 text-slate-600">
                {zone.description || "—"}
              </td>
              <td className="px-5 py-4">
                <div className="flex justify-end gap-3">
                  <button
                    aria-label={`Edit ${zone.name}`}
                    onClick={() => onEdit(zone)}
                    className="text-slate-600 hover:text-blue-700"
                  >
                    <Edit3 size={17} />
                  </button>
                  <button
                    aria-label={`Delete ${zone.name}`}
                    onClick={() => onDelete(zone)}
                    className="text-slate-600 hover:text-red-600"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
