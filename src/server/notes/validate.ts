import "server-only";
import { environment } from "@/server/environment";

const HTML_TAG = /<[^>]+>/;

export function containsHtml(input: string): boolean {
  return HTML_TAG.test(input);
}

export function looksLikeInjection(input: string): boolean {
  return environment.WALL_INJECTION_PATTERNS.some((re) => re.test(input));
}

export function normalizeWhitespace(input: string): string {
  return input.replace(/\s+/g, " ").trim();
}

export interface ScreenResult {
  ok: boolean;
  reason?: string;
}

export function screen(fields: { name: string; body: string }): ScreenResult {
  if (containsHtml(fields.name) || containsHtml(fields.body)) {
    return { ok: false, reason: "HTML is not allowed in a note." };
  }

  if (looksLikeInjection(fields.body) || looksLikeInjection(fields.name)) {
    return { ok: false, reason: "Submission rejected." };
  }

  return { ok: true };
}
