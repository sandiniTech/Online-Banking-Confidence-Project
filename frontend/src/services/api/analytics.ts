import { apiClient } from "./client";

export interface AnalyticsDatasetSummary {
  total_participants: number;
  total_task_attempts: number;
  completed_tasks: number;
  dataset_records: number;
}

export interface AnalyticsConfidenceDistribution {
  low: number;
  medium: number;
  high: number;
}

export interface AnalyticsTaskPerformance {
  task_code: string;
  task_name: string;
  display_order: number;
  total_attempts: number;
  completed_attempts: number;
  average_completion_time: number;
  average_errors: number;
}

export interface AnalyticsBehaviouralAverages {
  task_completion_time_sec: number;
  error_count: number;
  hesitation_time_sec: number;
  help_click_count: number;
  misclick_count: number;
  form_correction_count: number;
  scroll_count: number;
  mouse_movement_distance: number;
  mouse_direction_changes: number;
  mouse_jitter_score: number;
}

export interface ResearchAnalytics {
  dataset_summary: AnalyticsDatasetSummary;
  confidence_distribution: AnalyticsConfidenceDistribution;
  task_performance: AnalyticsTaskPerformance[];
  behavioural_averages: AnalyticsBehaviouralAverages;
}

export async function getResearchAnalytics(): Promise<ResearchAnalytics> {
  return apiClient.get<ResearchAnalytics>("/researcher/analytics");
}