import { apiClient } from "@/lib/api/client";
import { GeneratedDraftResponse } from "@/features/drafts/types/draft";

export async function generateHistoricalDraft(
  topic: string,
): Promise<GeneratedDraftResponse> {
  const response = await apiClient.post<GeneratedDraftResponse>(
    "/agent/generate",
    { topic },
  );

  return response.data;
}
