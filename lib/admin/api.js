"use client";

/* Thin API client for the admin UI. Attaches the Firebase ID token (live mode)
 * and always sends cookies (demo mode). Use the resource helpers below.
 */
let tokenProvider = async () => null;
export function setTokenProvider(fn) {
  tokenProvider = fn;
}

async function req(method, path, body) {
  const token = await tokenProvider();
  const headers = { "content-type": "application/json" };
  if (token) headers.authorization = `Bearer ${token}`;
  const res = await fetch(`/api${path}`, {
    method,
    headers,
    credentials: "same-origin",
    body: body ? JSON.stringify(body) : undefined,
    cache: "no-store",
  });
  if (res.status === 401) throw new Error("Unauthorized");
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json.error || `Request failed (${res.status})`);
  return json.data ?? json;
}

export const api = {
  list: (resource, query = {}) => {
    const qs = new URLSearchParams(
      Object.entries(query).filter(([, v]) => v !== undefined && v !== "")
    ).toString();
    return req("GET", `/${resource}${qs ? `?${qs}` : ""}`);
  },
  get: (resource, id) => req("GET", `/${resource}/${id}`),
  create: (resource, data) => req("POST", `/${resource}`, data),
  update: (resource, id, patch) => req("PATCH", `/${resource}/${id}`, patch),
  remove: (resource, id) => req("DELETE", `/${resource}/${id}`),
  dashboard: () => req("GET", `/dashboard`),
  analytics: () => req("GET", `/analytics`),
  upload: (filename, dataUrl) => req("POST", `/upload`, { filename, dataUrl }),
  seed: () => req("POST", `/seed`),
};
