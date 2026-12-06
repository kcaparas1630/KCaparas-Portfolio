import { getResumePage } from "@/server/resume";

export const revalidate = 3600;

export async function GET(
  _request: Request,
  { params }: RouteContext<"/resume/pages/[page]">,
) {
  const page = Number((await params).page);
  const image =
    Number.isInteger(page) && page > 0 ? await getResumePage(page) : undefined;
  if (!image) return new Response("No such page.", { status: 404 });

  return new Response(image, {
    headers: { "Content-Type": "image/webp" },
  });
}
