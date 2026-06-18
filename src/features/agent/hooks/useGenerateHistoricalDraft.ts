import { useMutation } from "@tanstack/react-query";
import { generateHistoricalDraft } from "../api/agentApi";

export function useGenerateHistoricalDraft() {
  return useMutation({
    mutationFn: generateHistoricalDraft,
  });
}
