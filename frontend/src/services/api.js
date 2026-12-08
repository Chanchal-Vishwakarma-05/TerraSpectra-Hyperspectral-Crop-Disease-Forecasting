
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";

export async function getDashboardStats() {
  const response = await fetch(`${API_BASE_URL}/dashboard/stats`);

  if (!response.ok) {
    throw new Error(`Dashboard API failed: ${response.status}`);
  }

  const data = await response.json();

  return {
    total_datasets: Number(data.total_datasets ?? 0),
    processed_datasets: Number(data.processed_datasets ?? 0),
    pending_datasets: Number(data.pending_datasets ?? 0),
    total_predictions: Number(data.total_predictions ?? 0),
    failed_datasets: Number(data.failed_datasets ?? 0),
  };
}
