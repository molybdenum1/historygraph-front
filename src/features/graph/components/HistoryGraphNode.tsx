import { Handle, NodeProps, Position } from "@xyflow/react";
import { clsx } from "clsx";
import { EntityType } from "@/features/entities/types/entity";

export interface HistoryGraphNodeData {
  label: string;
  type: EntityType;
  [key: string]: unknown;
}

const typeClasses: Record<EntityType, string> = {
  event: "border-blue-300 bg-blue-50 text-blue-950",
  person: "border-violet-300 bg-violet-50 text-violet-950",
  place: "border-teal-300 bg-teal-50 text-teal-950",
  state: "border-slate-300 bg-slate-50 text-slate-950",
  concept: "border-orange-300 bg-orange-50 text-orange-950",
};

export function HistoryGraphNode({
  data,
  selected,
}: NodeProps & { data: HistoryGraphNodeData }) {
  return (
    <div
      className={clsx(
        "min-w-40 max-w-56 rounded-md border px-3 py-2 shadow-sm transition",
        typeClasses[data.type],
        selected && "ring-2 ring-accent ring-offset-2",
      )}
    >
      <Handle type="target" position={Position.Left} className="!bg-slate-500" />
      <div className="text-xs font-medium uppercase text-slate-500">
        {data.type}
      </div>
      <div className="mt-1 break-words text-sm font-semibold leading-5">
        {data.label}
      </div>
      <Handle
        type="source"
        position={Position.Right}
        className="!bg-slate-500"
      />
    </div>
  );
}
