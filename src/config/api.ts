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
  sendLink: "/api/am/sendlink",
  verify: "/api/amp/reqprem",
};

export type ApiChoice = "1" | "2";

// API 1 = Nimzz, API 2 = SKYP (butuh SKYP_API_KEY di server)
export const API_OPTIONS: { id: ApiChoice; label: string; ready: boolean }[] = [
  { id: "1", label: "API 1", ready: true },
  { id: "2", label: "API 2", ready: true },
];
