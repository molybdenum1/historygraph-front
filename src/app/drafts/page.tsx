import { DraftList } from "@/features/drafts/components/DraftList";

export default function DraftsPage() {
  return (
    <section className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold text-ink">Drafts</h1>
        <p className="mt-1 text-sm text-slate-600">
          Review generated historical drafts and approve them into the graph.
        </p>
      </div>
      <DraftList />
    </section>
  );
}
