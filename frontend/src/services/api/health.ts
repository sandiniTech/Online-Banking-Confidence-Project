import { apiClient } from "./client";

export interface HealthResponse {
  status: string;
  message: string;
}

export const healthService = {
  check(): Promise<HealthResponse> {
    return apiClient.get<HealthResponse>("/health");
  },
};