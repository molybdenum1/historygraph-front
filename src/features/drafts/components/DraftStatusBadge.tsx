import { clsx } from "clsx";
import { DraftStatus } from "../types/draft";
import { getDraftStatusLabel } from "../api/draftsApi";

export function DraftStatusBadge({ status }: { status: DraftStatus }) {
  return (
    <span
      className={clsx(
        "inline-flex h-6 items-center rounded-full border px-2.5 text-xs font-medium",
        status === "pending" && "border-amber-200 bg-amber-50 text-amber-800",
        status === "approved" && "border-emerald-200 bg-emerald-50 text-emerald-800",
        status === "rejected" && "border-red-200 bg-red-50 text-red-800",
      )}
    >
      {getDraftStatusLabel(status)}
    </span>
  );
}
