"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Plus, Search } from "lucide-react";
import AppLayout from "@/components/AppLayout";
import DeleteDialog from "@/components/DeleteDialog";
import HostedZoneModal from "@/components/HostedZoneModal";
import HostedZoneTable from "@/components/HostedZoneTable";
import {
  createHostedZone,
  deleteHostedZone,
  getHostedZones,
  updateHostedZone,
} from "@/services/hostedZone";
import { HostedZone, HostedZonePayload } from "@/types/hostedZone";

const PAGE_SIZE = 8;

export default function HostedZonesPage() {
  const [zones, setZones] = useState<HostedZone[]>([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedZone, setSelectedZone] = useState<
    HostedZone | null | undefined
  >();
  const [zoneToDelete, setZoneToDelete] = useState<HostedZone | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  async function loadZones(searchTerm = search) {
    setIsLoading(true);
    try {
      const hostedZones = await getHostedZones(searchTerm || undefined);
      setZones(hostedZones);
    } catch {
      toast.error("Could not load hosted zones. Is the backend running?");
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    const searchFromUrl =
      new URLSearchParams(window.location.search).get("search") ?? "";
    setSearch(searchFromUrl);
    void loadZones(searchFromUrl);
  }, []);

  async function saveZone(zone: HostedZonePayload) {
    setIsSaving(true);
    try {
      if (selectedZone) {
        await updateHostedZone(selectedZone.id, zone);
        toast.success("Hosted zone updated");
      } else {
        await createHostedZone(zone);
        toast.success("Hosted zone created");
      }
      setSelectedZone(undefined);
      await loadZones();
    } catch {
      toast.error("Could not save the hosted zone");
    } finally {
      setIsSaving(false);
    }
  }

  async function confirmDelete() {
    if (!zoneToDelete) return;

    setIsSaving(true);
    try {
      await deleteHostedZone(zoneToDelete.id);
      toast.success("Hosted zone deleted");
      setZoneToDelete(null);
      await loadZones();
    } catch {
      toast.error("Could not delete the hosted zone");
    } finally {
      setIsSaving(false);
    }
  }

  const totalPages = Math.max(1, Math.ceil(zones.length / PAGE_SIZE));
  const currentZones = zones.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <AppLayout>
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Hosted zones</h1>
            <p className="mt-1 text-sm text-slate-600">
              Manage your DNS domains and their records.
            </p>
          </div>
          <button
            onClick={() => setSelectedZone(null)}
            className="inline-flex items-center gap-2 rounded bg-blue-700 px-4 py-2 text-sm font-medium text-white hover:bg-blue-800"
          >
            <Plus size={17} />
            Create hosted zone
          </button>
        </div>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            setPage(1);
            void loadZones();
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
              placeholder="Filter by domain or description"
              className="w-full rounded border border-slate-300 py-2 pl-9 pr-3 text-sm outline-none focus:border-blue-600"
            />
          </div>
          <button className="rounded border border-slate-300 px-4 text-sm hover:bg-white">
            Search
          </button>
        </form>

        {isLoading ? (
          <div className="rounded bg-white p-10 text-center text-slate-500">
            Loading hosted zones…
          </div>
        ) : (
          <>
            <HostedZoneTable
              zones={currentZones}
              onEdit={setSelectedZone}
              onDelete={setZoneToDelete}
            />
            <div className="mt-4 flex items-center justify-between text-sm text-slate-600">
              <span>
                {zones.length} hosted zone{zones.length === 1 ? "" : "s"}
              </span>
              <div className="flex items-center gap-2">
                <button
                  disabled={page === 1}
                  onClick={() => setPage(page - 1)}
                  className="rounded border px-3 py-1 disabled:opacity-40"
                >
                  Previous
                </button>
                <span>
                  Page {page} of {totalPages}
                </span>
                <button
                  disabled={page === totalPages}
                  onClick={() => setPage(page + 1)}
                  className="rounded border px-3 py-1 disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            </div>
          </>
        )}
      </div>

      {selectedZone !== undefined && (
        <HostedZoneModal
          zone={selectedZone}
          onClose={() => setSelectedZone(undefined)}
          onSave={saveZone}
          busy={isSaving}
        />
      )}
      {zoneToDelete && (
        <DeleteDialog
          title="Delete hosted zone?"
          message={`This will also delete every DNS record in ${zoneToDelete.name}.`}
          onCancel={() => setZoneToDelete(null)}
          onConfirm={confirmDelete}
          busy={isSaving}
        />
      )}
    </AppLayout>
  );
}
