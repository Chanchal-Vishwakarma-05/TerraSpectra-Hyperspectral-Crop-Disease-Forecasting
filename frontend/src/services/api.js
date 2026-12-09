
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";

// Common API request handler
async function apiRequest(endpoint, options = {}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      signal: controller.signal,
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(
        data.detail ||
        data.message ||
        `API request failed with status ${response.status}`
      );
    }

    return data;
  } catch (error) {
    if (error.name === "AbortError") {
      throw new Error("Request timed out. Please check your backend.");
    }

    if (error instanceof TypeError) {
      throw new Error(
        "Unable to connect to TerraSpectra backend. Check whether FastAPI is running."
      );
    }

    throw error;
  } finally {
    clearTimeout(timeout);
  }
}

// Fetch dashboard statistics
export async function getDashboardStats() {
  const data = await apiRequest("/dashboard/stats");

  return {
    total_datasets: Number(data.total_datasets ?? 0),
    processed_datasets: Number(data.processed_datasets ?? 0),
    pending_datasets: Number(data.pending_datasets ?? 0),
    failed_datasets: Number(data.failed_datasets ?? 0),
    total_predictions: Number(data.total_predictions ?? 0),
  };
}

// Generate crop disease prediction
export async function predictCropDisease(features) {
  if (!Array.isArray(features) || features.length === 0) {
    throw new Error("Please provide valid spectral features.");
  }

  return await apiRequest("/prediction/predict", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ features }),
  });
}
