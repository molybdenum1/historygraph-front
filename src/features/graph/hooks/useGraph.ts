import { useQuery } from "@tanstack/react-query";
import { getGraph } from "../api/graphApi";

export const graphQueryKey = ["graph"] as const;

export function useGraph() {
  return useQuery({
    queryKey: graphQueryKey,
    queryFn: getGraph,
  });
}
