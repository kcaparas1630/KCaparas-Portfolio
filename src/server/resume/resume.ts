import "server-only";
import { findObjectText, getObjectBytes } from "@/server/object-storage";
import { parseCurrentResume, type CurrentResume } from "@/entities/resume";

const CURRENT_RESUME_KEY = "resume/current.json";

export async function getCurrentResume(): Promise<CurrentResume | undefined> {
  return parseCurrentResume(await findObjectText(CURRENT_RESUME_KEY));
}

export async function getResumePdf(): Promise<
  Uint8Array<ArrayBuffer> | undefined
> {
  const resume = await getCurrentResume();

  return resume === undefined ? undefined : getObjectBytes(resume.pdf);
}

export async function getResumePage(
  page: number,
): Promise<Uint8Array<ArrayBuffer> | undefined> {
  const image = (await getCurrentResume())?.pages[page - 1]?.image;

  return image === undefined ? undefined : getObjectBytes(image);
}
