
import { apiClient } from "./client";

export interface ParticipantSession {
  id: string;
  participant_id: string;
  mode: "training" | "prediction";
  started_at: string;
  completed_at: string | null;
}

export async function getParticipantSessions(
  participantId: string
): Promise<ParticipantSession[]> {
  return apiClient.get<ParticipantSession[]>(
    `/participants/${participantId}/sessions`
  );
}
