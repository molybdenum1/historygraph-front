import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { approveDraft, rejectDraft } from "../api/draftsApi";
import { draftQueryKey } from "./useDraft";
import { draftsQueryKey } from "./useDrafts";

export function useApproveDraft(id: string) {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: () => approveDraft(id),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: draftQueryKey(id) }),
        queryClient.invalidateQueries({ queryKey: draftsQueryKey }),
      ]);
      router.refresh();
    },
  });
}

export function useRejectDraft(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => rejectDraft(id),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: draftQueryKey(id) }),
        queryClient.invalidateQueries({ queryKey: draftsQueryKey }),
      ]);
    },
  });
}
