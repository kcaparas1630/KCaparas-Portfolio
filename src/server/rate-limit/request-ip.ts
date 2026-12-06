export function requestIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() ?? forwarded;

  return headers.get("x-real-ip") ?? "unknown";
}
