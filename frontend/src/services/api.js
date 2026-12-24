// One function used by all pages to talk to the backend
export async function api(url, method = "GET", data) {
  const token = localStorage.getItem("token");
  const res = await fetch("/api" + url, {
    method,
    headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
    body: data ? JSON.stringify(data) : undefined,
  });
  const result = await res.json().catch(() => ({}));
  // Login expired: go back to the login page
  if (res.status === 401 && token) {
    localStorage.clear();
    window.location.hash = "/";
  }
  if (!res.ok) throw new Error(result.message || "Cannot reach the server");
  return result;
}

export const showDate = (d) => new Date(d).toLocaleDateString("en-IN", { timeZone: "UTC" });
