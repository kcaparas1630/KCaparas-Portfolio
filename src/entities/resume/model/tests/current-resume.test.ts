import { parseCurrentResume } from "../current-resume";

describe("reading the current résumé", () => {
  it("gives the PDF and each page with its size", () => {
    const text = JSON.stringify({
      pdf: "resume/r1/resume.pdf",
      pages: [{ image: "resume/r1/page-1.webp", width: 612, height: 792 }],
    });

    expect(parseCurrentResume(text)).toEqual({
      pdf: "resume/r1/resume.pdf",
      pages: [{ image: "resume/r1/page-1.webp", width: 612, height: 792 }],
    });
  });

  it("gives no résumé when none has been rendered", () => {
    expect(parseCurrentResume(undefined)).toBeUndefined();
  });

  it("refuses a pointer outside the résumé folder", () => {
    const text = JSON.stringify({
      pdf: "projects/secret.mdx",
      pages: [{ image: "resume/r1/page-1.webp", width: 612, height: 792 }],
    });

    expect(() => parseCurrentResume(text)).toThrow();
  });
});
