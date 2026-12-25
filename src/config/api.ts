// ============================================
// API LAMA (am-premium-nimzz.vercel.app)
// JANGAN DIUBAH
// ============================================
export const API_BASE_URL =
  import.meta.env["VITE_API_BASE_URL"] ?? "https://am-premium-nimzz.vercel.app";

export const API_ENDPOINTS = {
  health: "/api/health",
  info: "/api/info",
  sendLink: "/api/send-link",
  verify: "/api/verify",
} as const;

// ============================================
// API BARU (skyp.isaaw.web.id) — TAMBAHAN
// ============================================
export const SKYP_API_BASE_URL = "https://skyp.isaaw.web.id";

export const SKYP_API_ENDPOINTS = {
  health: "/api/health",
  config: "/api/config",
  keyStatus: "/api/key/status",
  emailBulk: "/api/am/email/bulk",
  sendLink: "/api/am/sendlink",
  reqPrem: "/api/amp/reqprem",
} as const;
