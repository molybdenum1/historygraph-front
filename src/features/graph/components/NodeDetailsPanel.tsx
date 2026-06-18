"use client";

import { X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ErrorState } from "@/components/ui/ErrorState";
import { LoadingState } from "@/components/ui/LoadingState";
import { EntityTypeBadge } from "@/features/entities/components/EntityTypeBadge";
import { useEntityDetails } from "@/features/entities/hooks/useEntityDetails";
import { getApiErrorMessage } from "@/lib/api/client";

function formatDate(value: string | null): string {
  if (!value) {
    return "Unknown";
  }

  return new Date(value).toLocaleDateString();
}

export function NodeDetailsPanel({
  entityId,
  onClose,
}: {
  entityId: string | null;
  onClose: () => void;
}) {
  const { data, error, isError, isLoading } = useEntityDetails(entityId);

  if (!entityId) {
    return (
      <aside className="rounded-md border border-line bg-white p-4 shadow-soft">
        <p className="text-sm text-slate-600">Select a node to inspect it.</p>
      </aside>
    );
  }

  return (
    <aside className="rounded-md border border-line bg-white shadow-soft">
      <div className="flex items-start justify-between gap-3 border-b border-line p-4">
        <div>
          <p className="text-xs font-medium uppercase text-slate-500">
            Node details
          </p>
          {data ? (
            <h2 className="mt-1 text-lg font-semibold text-ink">
              {data.entity.name}
            </h2>
          ) : null}
        </div>
        <Button
          type="button"
          variant="secondary"
          onClick={onClose}
          className="h-8 w-8 p-0"
          aria-label="Close details"
        >
          <X className="h-4 w-4" aria-hidden />
        </Button>
      </div>

      <div className="p-4">
        {isLoading ? <LoadingState label="Loading entity" /> : null}
        {isError ? <ErrorState message={getApiErrorMessage(error)} /> : null}
        {data ? (
          <div className="space-y-5">
            <EntityTypeBadge type={data.entity.type} />
            <p className="text-sm leading-6 text-slate-700">
              {data.entity.description ?? "No description available."}
            </p>
            <dl className="grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-md bg-panel p-3">
                <dt className="text-xs uppercase text-slate-500">Start</dt>
                <dd className="mt-1 font-medium text-slate-900">
                  {formatDate(data.entity.dateStart)}
                </dd>
              </div>
              <div className="rounded-md bg-panel p-3">
                <dt className="text-xs uppercase text-slate-500">End</dt>
                <dd className="mt-1 font-medium text-slate-900">
                  {formatDate(data.entity.dateEnd)}
                </dd>
              </div>
            </dl>
            <div>
              <h3 className="text-sm font-semibold text-ink">
                Connected entities
              </h3>
              <div className="mt-2 space-y-2">
                {data.connectedEntities.length ? (
                  data.connectedEntities.map((entity) => (
                    <div
                      key={entity.id}
                      className="rounded-md border border-line px-3 py-2"
                    >
                      <p className="text-sm font-medium text-slate-900">
                        {entity.name}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {entity.type}
                      </p>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-slate-500">No connections yet.</p>
                )}
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </aside>
  );
}
