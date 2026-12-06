import { z } from "zod";

export interface ResumeStorage {
  put: (key: string, body: Uint8Array, contentType: string) => Promise<void>;
  list: (prefix: string) => Promise<string[]>;
  remove: (keys: string[]) => Promise<void>;
}

interface PublishResumeInput {
  document: Blob;
  render: (document: Blob) => Promise<Response>;
  storage: ResumeStorage;
  renderId: string;
}

export const CURRENT_RESUME_KEY = "resume/current.json";

const manifestSchema = z.object({
  pages: z
    .array(
      z.object({ index: z.number(), width: z.number(), height: z.number() }),
    )
    .min(1),
});

const refusalSchema = z.object({ code: z.string(), message: z.string() });

async function readRefusal(response: Response): Promise<string> {
  const parsed = refusalSchema.safeParse(
    await response.json().catch(() => null),
  );

  return parsed.success
    ? `${parsed.data.code}: ${parsed.data.message}`
    : `HTTP ${String(response.status)}`;
}

async function bytesOf(part: FormDataEntryValue | null): Promise<Uint8Array> {
  if (!(part instanceof Blob)) throw new Error("Diplex sent no file part.");

  return new Uint8Array(await part.arrayBuffer());
}

export async function publishResume({
  document,
  render,
  storage,
  renderId,
}: PublishResumeInput): Promise<void> {
  const response = await render(document);
  if (!response.ok)
    throw new Error(
      `Diplex refused the résumé: ${await readRefusal(response)}`,
    );

  const form = await response.formData();
  const manifestPart = form.get("manifest");
  if (typeof manifestPart !== "string")
    throw new Error("Diplex sent no manifest.");

  const manifest = manifestSchema.parse(JSON.parse(manifestPart));
  const images = form.getAll("page");
  if (images.length !== manifest.pages.length)
    throw new Error(
      `Diplex sent ${String(images.length)} page images for ${String(manifest.pages.length)} pages.`,
    );

  const folder = `resume/${renderId}`;
  const pdf = `${folder}/resume.pdf`;

  await storage.put(pdf, await bytesOf(form.get("pdf")), "application/pdf");

  const pages = [];
  for (const [index, page] of manifest.pages.entries()) {
    const image = `${folder}/page-${String(page.index)}.webp`;

    await storage.put(
      image,
      await bytesOf(images[index] ?? null),
      "image/webp",
    );
    pages.push({ image, width: page.width, height: page.height });
  }

  await storage.put(
    CURRENT_RESUME_KEY,
    new TextEncoder().encode(JSON.stringify({ pdf, pages })),
    "application/json",
  );

  const earlier = (await storage.list("resume/")).filter(
    (key) => key !== CURRENT_RESUME_KEY && !key.startsWith(`${folder}/`),
  );
  if (earlier.length > 0) await storage.remove(earlier);
}
