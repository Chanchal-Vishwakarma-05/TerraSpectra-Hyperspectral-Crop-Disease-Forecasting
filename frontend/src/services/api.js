
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

export async function getDashboardStats() {
  const controller = new AbortController();

  const timeoutId = setTimeout(() => {
    controller.abort();
  }, 10000);

  try {
    const response = await fetch(`${API_BASE_URL}/dashboard/stats`, {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(
        `Dashboard API error: ${response.status} ${response.statusText}`
      );
    }

    const data = await response.json();

    const requiredFields = [
      "total_datasets",
      "processed_datasets",
      "pending_datasets",
      "total_predictions",
    ];

    for (const field of requiredFields) {
      if (typeof data[field] !== "number") {
        throw new Error(`Invalid dashboard response: missing ${field}`);
      }
    }

    return data;
  } catch (error) {
    if (error.name === "AbortError") {
      throw new Error("Request timed out. Please check your backend.");
    }

    throw error;
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function predictCropDisease(features) {
  const response = await fetch(`${API_BASE_URL}/prediction/predict`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ features }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Prediction failed");
  }

  return data;
}
