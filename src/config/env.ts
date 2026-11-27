export function normalizeApiUrl(value?: string): string {
  const rawApiUrl = value?.trim() || "/api";
  const normalizedApiUrl = rawApiUrl.replace(/\/+$/, "");
  if (!normalizedApiUrl) {
    return "/api";
  }
  if (/^https?:\/\/[^/]+$/i.test(normalizedApiUrl)) {
    return `${normalizedApiUrl}/api`;
  }
  return normalizedApiUrl;
}

export const API_URL = normalizeApiUrl(import.meta.env.VITE_API_URL);
