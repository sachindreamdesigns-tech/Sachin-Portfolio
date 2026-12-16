// Env var names are case-sensitive; accept RESEND_API_KEY however it was capitalised in Vercel.
export function envKey(name: string): string {
  const key = Object.keys(process.env).find((k) => k.toLowerCase() === name.toLowerCase());
  return key ? (process.env[key] ?? "").trim() : "";
}
