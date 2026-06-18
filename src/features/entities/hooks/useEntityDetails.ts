import { useQuery } from "@tanstack/react-query";
import { getEntityDetails } from "../api/entitiesApi";

export function entityDetailsQueryKey(id: string | null) {
  return ["entity-details", id] as const;
}

export function useEntityDetails(id: string | null) {
  return useQuery({
    queryKey: entityDetailsQueryKey(id),
    queryFn: () => getEntityDetails(id as string),
    enabled: Boolean(id),
  });
}
