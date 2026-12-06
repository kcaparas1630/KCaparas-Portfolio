export const RESUME_HREF = "/resume";

export const RESUME_PDF_HREF = "/resume/pdf";

export function resumePageHref(page: number): string {
  return `/resume/pages/${String(page)}`;
}
