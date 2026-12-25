export const API_BASE_URL =
  import.meta.env["VITE_API_BASE_URL"] ?? "https://am-premium-nimzz.vercel.app";

export const API_ENDPOINTS = {
  health: "/api/health",
  info: "/api/info",
  sendLink: "/api/send-link",
  verify: "/api/verify",
};

export const SKYP_API_BASE_URL =
  import.meta.env["VITE_SKYP_API_BASE_URL"] ?? "https://skyp.isaaw.web.id";

export const SKYP_ENDPOINTS = {
  health: "/api/health",
  config: "/api/config",
  keyStatus: "/api/key/status",
};

// API 2: isi VITE_API2_BASE_URL dengan API yang punya /api/send-link dan /api/verify
export const API2_BASE_URL: string = import.meta.env["VITE_API2_BASE_URL"] ?? "";

export type ApiChoice = "1" | "2";

export const API_OPTIONS: { id: ApiChoice; label: string; ready: boolean }[] = [
  { id: "1", label: "API 1", ready: true },
  { id: "2", label: "API 2", ready: API2_BASE_URL !== "" },
];

export function baseUrlFor(api: ApiChoice) {
  return api === "2" && API2_BASE_URL ? API2_BASE_URL : API_BASE_URL;
}
