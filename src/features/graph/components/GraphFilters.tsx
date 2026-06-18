import { EntityType } from "@/features/entities/types/entity";
import { GraphFilterState } from "../types/graph";

const filterOptions: Array<{ type: EntityType; label: string }> = [
  { type: "event", label: "Events" },
  { type: "person", label: "People" },
  { type: "place", label: "Places" },
  { type: "state", label: "States" },
  { type: "concept", label: "Concepts" },
];

export const defaultGraphFilters: GraphFilterState = {
  event: true,
  person: true,
  place: true,
  state: true,
  concept: true,
};

export function GraphFilters({
  filters,
  onChange,
}: {
  filters: GraphFilterState;
  onChange: (filters: GraphFilterState) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {filterOptions.map((option) => (
        <label
          key={option.type}
          className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-md border border-line bg-white px-3 text-sm text-slate-700 hover:bg-slate-50"
        >
          <input
            type="checkbox"
            className="h-4 w-4 rounded border-line text-accent focus:ring-accent"
            checked={filters[option.type]}
            onChange={(event) =>
              onChange({
                ...filters,
                [option.type]: event.target.checked,
              })
            }
          />
          {option.label}
        </label>
      ))}
    </div>
  );
}
