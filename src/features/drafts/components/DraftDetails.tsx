"use client";

import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { LoadingState } from "@/components/ui/LoadingState";
import { EntityTypeBadge } from "@/features/entities/components/EntityTypeBadge";
import { getApiErrorMessage } from "@/lib/api/client";
import { useDraft } from "../hooks/useDraft";
import { DraftActions } from "./DraftActions";
import { DraftStatusBadge } from "./DraftStatusBadge";

export function DraftDetails({ draftId }: { draftId: string }) {
  const { data, error, isError, isLoading } = useDraft(draftId);

  if (isLoading) {
    return <LoadingState label="Loading draft" />;
  }

  if (isError) {
    return <ErrorState message={getApiErrorMessage(error)} />;
  }

  if (!data) {
    return <EmptyState title="Draft not found" />;
  }

  const content = data.rawResponse;

  return (
    <div className="space-y-5">
      <Link
        href="/drafts"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden />
        Drafts
      </Link>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
        <section className="space-y-5">
          <div className="rounded-md border border-line bg-white p-5 shadow-soft">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h1 className="text-2xl font-semibold text-ink">
                  {data.topic}
                </h1>
                <p className="mt-1 text-sm text-slate-500">
                  {new Date(data.createdAt).toLocaleString()}
                </p>
              </div>
              <DraftStatusBadge status={data.status} />
            </div>
            <p className="mt-5 leading-7 text-slate-700">{content.summary}</p>
          </div>

          <section className="rounded-md border border-line bg-white p-5 shadow-soft">
            <h2 className="text-lg font-semibold text-ink">Entities</h2>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {content.entities.map((entity) => (
                <article
                  key={`${entity.type}-${entity.name}`}
                  className="rounded-md border border-line p-4"
                >
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-medium text-ink">{entity.name}</h3>
                    <EntityTypeBadge type={entity.type} />
                  </div>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {entity.description}
                  </p>
                  {entity.dateStart || entity.dateEnd ? (
                    <p className="mt-3 text-xs text-slate-500">
                      {[entity.dateStart, entity.dateEnd]
                        .filter(Boolean)
                        .join(" to ")}
                    </p>
                  ) : null}
                </article>
              ))}
            </div>
          </section>

          <section className="rounded-md border border-line bg-white p-5 shadow-soft">
            <h2 className="text-lg font-semibold text-ink">Relations</h2>
            <div className="mt-4 space-y-3">
              {content.relations.map((relation) => (
                <article
                  key={`${relation.from}-${relation.relationType}-${relation.to}`}
                  className="rounded-md border border-line p-4"
                >
                  <div className="flex flex-wrap items-center gap-2 text-sm">
                    <span className="font-medium text-ink">
                      {relation.from}
                    </span>
                    <span className="rounded-full bg-slate-100 px-2 py-1 text-xs font-medium text-slate-700">
                      {relation.relationType}
                    </span>
                    <span className="font-medium text-ink">{relation.to}</span>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {relation.explanation}
                  </p>
                  <p className="mt-2 text-xs text-slate-500">
                    Confidence {Math.round(relation.confidence * 100)}%
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section className="rounded-md border border-line bg-white p-5 shadow-soft">
            <h2 className="text-lg font-semibold text-ink">Sources</h2>
            <div className="mt-4 space-y-3">
              {content.sources.map((source) => (
                <article
                  key={`${source.title}-${source.url ?? "no-url"}`}
                  className="rounded-md border border-line p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-medium text-ink">{source.title}</h3>
                    {source.url ? (
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noreferrer"
                        className="shrink-0 rounded-md p-1 text-slate-500 hover:bg-slate-100 hover:text-ink"
                        aria-label={`Open ${source.title}`}
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden />
                      </a>
                    ) : null}
                  </div>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {source.description}
                  </p>
                </article>
              ))}
            </div>
          </section>
        </section>

        <aside className="lg:sticky lg:top-6 lg:self-start">
          <DraftActions draftId={data.id} status={data.status} />
        </aside>
      </div>
    </div>
  );
}
