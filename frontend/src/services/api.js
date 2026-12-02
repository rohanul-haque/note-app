const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8080/api/v1";

export async function apiRequest(path, options = {}) {
  const { headers = {}, ...rest } = options;

  const response = await fetch(`${API_BASE_URL}${path}`, {
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...headers,
    },
    ...rest,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "Request failed");
  }

  return data;
}
