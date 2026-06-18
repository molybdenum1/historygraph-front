import { apiClient } from "@/lib/api/client";
import { GraphResponse } from "../types/graph";

export async function getGraph(): Promise<GraphResponse> {
  const response = await apiClient.get<GraphResponse>("/graph");
  return response.data;
}
