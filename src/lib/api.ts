export const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://paintzone-api.paintzone2027.workers.dev";

export const lkr = (cents: number | null | undefined) =>
  cents == null ? "—" : "Rs. " + (cents / 100).toLocaleString("en-LK", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
export const toCents = (v: string | number | null | undefined) =>
  v === null || v === undefined || String(v).trim() === "" ? null : Math.round(Number(v) * 100);

const TOKEN_KEY = "pz_token";
export const getToken = () => {
  try { return localStorage.getItem(TOKEN_KEY) || ""; } catch { return ""; }
};
export const setToken = (t: string) => {
  try { if (t) localStorage.setItem(TOKEN_KEY, t); else localStorage.removeItem(TOKEN_KEY); } catch { /* ignore */ }
};

export const isDemoMode = () => typeof window !== "undefined" && new URLSearchParams(window.location.search).get("demo") === "1";
export const demoHeaders = (): Record<string,string> => isDemoMode() ? {"X-Paintzone-Demo":"1"} : {};
export class ApiError extends Error {
  status: number;
  constructor(msg: string, status: number) { super(msg); this.status = status; }
}

export async function api<T = unknown>(path: string, method = "GET", data?: unknown): Promise<T> {
  const t = getToken();
  let r: Response;
  try {
    r = await fetch(API_URL + path, {
      method,
      headers: { ...(!path.startsWith("/auth/") && path !== "/me" ? demoHeaders() : {}), ...(t ? { Authorization: "Bearer " + t } : {}), ...(data !== undefined ? { "Content-Type": "application/json" } : {}) },
      ...(data !== undefined ? { body: JSON.stringify(data) } : {}),
    });
  } catch {
    throw new ApiError("No connection to the server. Check internet.", 0);
  }
  let j: { error?: string } = {};
  try { j = await r.json(); } catch { /* empty */ }
  if (r.status === 404 && j.error === "Not found") throw new ApiError("This feature needs the latest API deployment (see setup).", 404);
  if (!r.ok) throw new ApiError(j.error || "Request failed", r.status);
  return j as T;
}
