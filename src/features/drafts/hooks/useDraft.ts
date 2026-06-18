import { useQuery } from "@tanstack/react-query";
import { getDraft } from "../api/draftsApi";

export function draftQueryKey(id: string) {
  return ["draft", id] as const;
}

export function useDraft(id: string) {
  return useQuery({
    queryKey: draftQueryKey(id),
    queryFn: () => getDraft(id),
    enabled: Boolean(id),
  });
}
