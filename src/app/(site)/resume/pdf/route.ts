import { getResumePdf } from "@/server/resume";

export const revalidate = 3600;

export async function GET() {
  const pdf = await getResumePdf();
  if (!pdf) return new Response("No résumé yet.", { status: 404 });

  return new Response(pdf, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="kent-caparas-resume.pdf"',
    },
  });
}
