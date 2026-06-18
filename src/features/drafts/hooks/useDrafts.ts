import { useQuery } from "@tanstack/react-query";
import { getDrafts } from "../api/draftsApi";

export const draftsQueryKey = ["drafts"] as const;

export function useDrafts() {
  return useQuery({
    queryKey: draftsQueryKey,
    queryFn: getDrafts,
  });
}
