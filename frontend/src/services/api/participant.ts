
import { apiClient } from "./client";

export interface Participant {
  id: string;
  participant_code: string;
  created_at: string;
}

export async function getParticipants(): Promise<Participant[]> {
  return apiClient.get<Participant[]>("/participants");
}
