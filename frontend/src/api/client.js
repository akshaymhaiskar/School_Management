const API_BASE_URL = (import.meta.env.VITE_API_URL || "/api").replace(/\/$/, "");

export async function apiRequest(path, options = {}) {
  let response;

  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      headers: {
        "Content-Type": "application/json",
        ...(options.headers || {}),
      },
      ...options,
    });
  } catch (error) {
    throw new Error("Unable to reach the server. Check that the backend is running.");
  }

  const responseText = await response.text();
  let payload = {};

  if (responseText) {
    try {
      payload = JSON.parse(responseText);
    } catch (error) {
      payload = {};
    }
  }

  if (!response.ok) {
    const proxyLikeFailure =
      responseText.includes("ECONNREFUSED") ||
      responseText.includes("proxy error") ||
      responseText.includes("Error occurred while trying to proxy");

    if (proxyLikeFailure) {
      throw new Error("Unable to reach the backend server on port 5000. Start the backend and try again.");
    }

    throw new Error(
      payload.message ||
        `Request failed with status ${response.status}.`
    );
  }

  return payload;
}
