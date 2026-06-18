import { GraphCanvas } from "@/features/graph/components/GraphCanvas";

export default function GraphPage() {
  return (
    <section className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold text-ink">Graph</h1>
        <p className="mt-1 text-sm text-slate-600">
          Explore approved entities and historical relationships.
        </p>
      </div>
      <GraphCanvas />
    </section>
  );
}
