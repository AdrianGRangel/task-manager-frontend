export function resolveApiUrl(value?: string, isProduction = false): string {
  if (isProduction) {
    return "/api";
  }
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

export const API_URL = resolveApiUrl(
  import.meta.env.VITE_API_URL,
  import.meta.env.PROD,
);
