import { apiClient } from './client'

export interface CreateSessionRequest {
  participant_id: string
  mode: 'training' | 'prediction'
}

export interface SessionResponse {
  id: string
  participant_id: string
  mode: 'training' | 'prediction'
  started_at: string
  completed_at: string | null
}

export async function createSession(
  data: CreateSessionRequest,
): Promise<SessionResponse> {
  return apiClient.post<SessionResponse>('/sessions', data)
}