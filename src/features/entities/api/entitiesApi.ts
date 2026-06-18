import { apiClient } from "@/lib/api/client";
import { EntityDetails } from "../types/entity";

export async function getEntityDetails(id: string): Promise<EntityDetails> {
  const response = await apiClient.get<EntityDetails>(`/entities/${id}`);
  return response.data;
}
