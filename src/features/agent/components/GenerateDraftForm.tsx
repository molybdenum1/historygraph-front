"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { ErrorState } from "@/components/ui/ErrorState";
import { getApiErrorMessage } from "@/lib/api/client";
import {
  GenerateDraftFormValues,
  generateDraftSchema,
} from "../schemas/generateDraftSchema";
import { useGenerateHistoricalDraft } from "../hooks/useGenerateHistoricalDraft";

export function GenerateDraftForm() {
  const router = useRouter();
  const mutation = useGenerateHistoricalDraft();
  const form = useForm<GenerateDraftFormValues>({
    resolver: zodResolver(generateDraftSchema),
    defaultValues: {
      topic: "French Revolution",
    },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    const draft = await mutation.mutateAsync(values.topic);
    router.push(`/drafts/${draft.draftId}`);
  });

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-md border border-line bg-white p-4 shadow-soft sm:p-5"
    >
      <label
        htmlFor="topic"
        className="block text-sm font-medium text-slate-800"
      >
        Historical topic
      </label>
      <div className="mt-2 flex flex-col gap-3 sm:flex-row">
        <input
          id="topic"
          type="text"
          className="h-11 min-w-0 flex-1 rounded-md border border-line bg-white px-3 text-base text-ink outline-none transition placeholder:text-slate-400 focus:border-accent focus:ring-2 focus:ring-accent/15"
          placeholder="French Revolution"
          {...form.register("topic")}
        />
        <Button
          type="submit"
          disabled={mutation.isPending}
          icon={<Sparkles className="h-4 w-4" aria-hidden />}
          className="w-full sm:w-auto"
        >
          {mutation.isPending ? "Generating" : "Generate Historical Draft"}
        </Button>
      </div>
      {form.formState.errors.topic ? (
        <p className="mt-2 text-sm text-red-700">
          {form.formState.errors.topic.message}
        </p>
      ) : null}
      {mutation.isError ? (
        <div className="mt-4">
          <ErrorState message={getApiErrorMessage(mutation.error)} />
        </div>
      ) : null}
    </form>
  );
}
