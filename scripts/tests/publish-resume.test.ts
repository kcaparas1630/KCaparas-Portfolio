import { publishResume, type ResumeStorage } from "../publish-resume";

function fakeStorage() {
  const objects = new Map<string, { body: Uint8Array; contentType: string }>();
  const storage: ResumeStorage = {
    put: (key, body, contentType) => {
      objects.set(key, { body, contentType });

      return Promise.resolve();
    },
    list: (prefix) =>
      Promise.resolve(
        [...objects.keys()].filter((key) => key.startsWith(prefix)),
      ),
    remove: (keys) => {
      for (const key of keys) objects.delete(key);

      return Promise.resolve();
    },
  };

  return { objects, storage };
}

function diplexResponse(pageCount: number): Response {
  const form = new FormData();

  form.append(
    "manifest",
    JSON.stringify({
      pages: Array.from({ length: pageCount }, (_, index) => ({
        index: index + 1,
        width: 612,
        height: 792,
      })),
    }),
  );
  for (let index = 1; index <= pageCount; index++)
    form.append(
      "page",
      new Blob([`page ${String(index)}`], { type: "image/webp" }),
      `page-${String(index).padStart(4, "0")}.webp`,
    );
  form.append(
    "pdf",
    new Blob(["%PDF"], { type: "application/pdf" }),
    "document.pdf",
  );

  return new Response(form);
}

const docx = new Blob(["docx"]);

describe("publishing the résumé", () => {
  it("stores the PDF and every page image under the render's own folder", async () => {
    const { objects, storage } = fakeStorage();

    await publishResume({
      document: docx,
      render: () => Promise.resolve(diplexResponse(2)),
      storage,
      renderId: "r1",
    });

    expect([...objects.keys()].sort()).toEqual([
      "resume/current.json",
      "resume/r1/page-1.webp",
      "resume/r1/page-2.webp",
      "resume/r1/resume.pdf",
    ]);
    expect(objects.get("resume/r1/resume.pdf")?.contentType).toBe(
      "application/pdf",
    );
  });

  it("points the current résumé at the new render with each page's size", async () => {
    const { objects, storage } = fakeStorage();

    await publishResume({
      document: docx,
      render: () => Promise.resolve(diplexResponse(1)),
      storage,
      renderId: "r2",
    });

    const current: unknown = JSON.parse(
      new TextDecoder().decode(objects.get("resume/current.json")?.body),
    );

    expect(current).toEqual({
      pdf: "resume/r2/resume.pdf",
      pages: [{ image: "resume/r2/page-1.webp", width: 612, height: 792 }],
    });
  });

  it("removes every earlier render once the new one is current", async () => {
    const { objects, storage } = fakeStorage();
    const publish = (renderId: string) =>
      publishResume({
        document: docx,
        render: () => Promise.resolve(diplexResponse(1)),
        storage,
        renderId,
      });

    await publish("old");
    await publish("new");

    expect([...objects.keys()].sort()).toEqual([
      "resume/current.json",
      "resume/new/page-1.webp",
      "resume/new/resume.pdf",
    ]);
  });

  it("writes the current résumé last, after every file is stored", async () => {
    const order: string[] = [];
    const fake = fakeStorage().storage;
    const storage: ResumeStorage = {
      ...fake,
      put: (key, body, contentType) => {
        order.push(key);

        return fake.put(key, body, contentType);
      },
    };

    await publishResume({
      document: docx,
      render: () => Promise.resolve(diplexResponse(3)),
      storage,
      renderId: "r3",
    });

    expect(order.at(-1)).toBe("resume/current.json");
  });

  it("leaves the current résumé alone when Diplex refuses the document", async () => {
    const { objects, storage } = fakeStorage();
    const refusal = new Response(
      JSON.stringify({ code: "macros_not_allowed", message: "Macros." }),
      { status: 422 },
    );

    await expect(
      publishResume({
        document: docx,
        render: () => Promise.resolve(refusal),
        storage,
        renderId: "r4",
      }),
    ).rejects.toThrow("macros_not_allowed");
    expect(objects.size).toBe(0);
  });

  it("refuses a render whose page count does not match its images", async () => {
    const { objects, storage } = fakeStorage();
    const response = diplexResponse(2);
    const form = await response.formData();

    form.delete("page");
    form.append("page", new Blob(["only one"]), "page-0001.webp");

    await expect(
      publishResume({
        document: docx,
        render: () => Promise.resolve(new Response(form)),
        storage,
        renderId: "r5",
      }),
    ).rejects.toThrow("page");
    expect(objects.has("resume/current.json")).toBe(false);
  });
});
