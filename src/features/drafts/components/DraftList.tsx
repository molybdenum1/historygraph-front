"use client";

import Link from "next/link";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { LoadingState } from "@/components/ui/LoadingState";
import { getApiErrorMessage } from "@/lib/api/client";
import { useDrafts } from "../hooks/useDrafts";
import { DraftStatusBadge } from "./DraftStatusBadge";

export function DraftList() {
  const { data, error, isError, isLoading } = useDrafts();

  if (isLoading) {
    return <LoadingState label="Loading drafts" />;
  }

  if (isError) {
    return <ErrorState message={getApiErrorMessage(error)} />;
  }

  if (!data?.length) {
    return <EmptyState title="No drafts yet" />;
  }

  return (
    <div className="overflow-hidden rounded-md border border-line bg-white shadow-soft">
      <div className="grid grid-cols-[1fr_120px_160px] gap-4 border-b border-line bg-panel px-4 py-3 text-xs font-medium uppercase text-slate-500 max-md:hidden">
        <span>Topic</span>
        <span>Status</span>
        <span>Created</span>
      </div>
      <div className="divide-y divide-line">
        {data.map((draft) => (
          <Link
            key={draft.id}
            href={`/drafts/${draft.id}`}
            className="grid gap-3 px-4 py-4 hover:bg-slate-50 md:grid-cols-[1fr_120px_160px] md:items-center"
          >
            <div>
              <p className="font-medium text-ink">{draft.topic}</p>
              <p className="mt-1 text-xs text-slate-500 md:hidden">
                {new Date(draft.createdAt).toLocaleString()}
              </p>
            </div>
            <DraftStatusBadge status={draft.status} />
            <span className="text-sm text-slate-600 max-md:hidden">
              {new Date(draft.createdAt).toLocaleString()}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
