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
