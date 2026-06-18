import { apiClient } from "@/lib/api/client";
import { Draft, DraftStatus } from "../types/draft";

export async function getDrafts(): Promise<Draft[]> {
  const response = await apiClient.get<Draft[]>("/drafts");
  return response.data;
}

export async function getDraft(id: string): Promise<Draft> {
  const response = await apiClient.get<Draft>(`/drafts/${id}`);
  return response.data;
}

export async function approveDraft(id: string): Promise<unknown> {
  const response = await apiClient.post(`/drafts/${id}/approve`);
  return response.data;
}

export async function rejectDraft(id: string): Promise<Draft> {
  const response = await apiClient.post<Draft>(`/drafts/${id}/reject`);
  return response.data;
}

export function getDraftStatusLabel(status: DraftStatus): string {
  return status[0].toUpperCase() + status.slice(1);
}
