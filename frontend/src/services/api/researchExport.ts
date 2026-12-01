import { apiClient } from "./client";

export async function exportResearchDataset(): Promise<void> {
  const response = await fetch(`${apiClient.baseURL}/research-export/csv`);

  if (!response.ok) {
    throw new Error("Failed to export research dataset.");
  }

  const blob = await response.blob();
  const downloadUrl = window.URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = downloadUrl;
  link.download = "online_banking_research_dataset.csv";

  document.body.appendChild(link);
  link.click();
  link.remove();

  window.URL.revokeObjectURL(downloadUrl);
}