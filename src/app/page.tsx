import Link from "next/link";
import { GenerateDraftForm } from "@/features/agent/components/GenerateDraftForm";

export default function HomePage() {
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
      <section className="space-y-5">
        <div>
          <h1 className="text-3xl font-semibold tracking-normal text-ink sm:text-4xl">
            HistoryGraph AI
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
            Generate structured historical drafts with entities, relations, and
            sources ready for review.
          </p>
        </div>
        <GenerateDraftForm />
      </section>

      <aside className="rounded-md border border-line bg-white p-4 shadow-soft">
        <h2 className="text-sm font-semibold text-slate-900">Review queue</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Continue reviewing pending drafts or inspect approved graph material.
        </p>
        <Link
          href="/drafts"
          className="mt-4 inline-flex h-10 items-center rounded-md border border-line px-4 text-sm font-medium text-slate-800 hover:bg-slate-50"
        >
          Open Drafts
        </Link>
      </aside>
    </div>
  );
}
