"use client";

import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { ErrorState } from "@/components/ui/ErrorState";
import { getApiErrorMessage } from "@/lib/api/client";
import { DraftStatus } from "../types/draft";
import { useApproveDraft, useRejectDraft } from "../hooks/useDraftActions";

export function DraftActions({
  draftId,
  status,
}: {
  draftId: string;
  status: DraftStatus;
}) {
  const approveMutation = useApproveDraft(draftId);
  const rejectMutation = useRejectDraft(draftId);
  const isLocked = status !== "pending";
  const isWorking = approveMutation.isPending || rejectMutation.isPending;

  return (
    <div className="rounded-md border border-line bg-white p-4 shadow-soft">
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button
          type="button"
          disabled={isLocked || isWorking}
          onClick={() => approveMutation.mutate()}
          icon={<Check className="h-4 w-4" aria-hidden />}
        >
          {approveMutation.isPending ? "Approving" : "Approve Draft"}
        </Button>
        <Button
          type="button"
          variant="danger"
          disabled={isLocked || isWorking}
          onClick={() => rejectMutation.mutate()}
          icon={<X className="h-4 w-4" aria-hidden />}
        >
          {rejectMutation.isPending ? "Rejecting" : "Reject Draft"}
        </Button>
      </div>
      {isLocked ? (
        <p className="mt-3 text-sm text-slate-600">
          This draft has already been {status}.
        </p>
      ) : null}
      {approveMutation.isError ? (
        <div className="mt-4">
          <ErrorState message={getApiErrorMessage(approveMutation.error)} />
        </div>
      ) : null}
      {rejectMutation.isError ? (
        <div className="mt-4">
          <ErrorState message={getApiErrorMessage(rejectMutation.error)} />
        </div>
      ) : null}
    </div>
  );
}
