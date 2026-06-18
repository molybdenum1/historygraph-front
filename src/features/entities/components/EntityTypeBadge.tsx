import { clsx } from "clsx";
import { DraftEntity } from "@/features/drafts/types/draft";

export function EntityTypeBadge({ type }: { type: DraftEntity["type"] }) {
  return (
    <span
      className={clsx(
        "inline-flex h-6 items-center rounded-full border px-2.5 text-xs font-medium",
        type === "event" && "border-blue-200 bg-blue-50 text-blue-800",
        type === "person" && "border-violet-200 bg-violet-50 text-violet-800",
        type === "place" && "border-teal-200 bg-teal-50 text-teal-800",
        type === "state" && "border-slate-300 bg-slate-100 text-slate-800",
        type === "concept" && "border-orange-200 bg-orange-50 text-orange-800",
      )}
    >
      {type}
    </span>
  );
}
