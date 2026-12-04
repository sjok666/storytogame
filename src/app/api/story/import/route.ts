import { z } from "zod";
import { buildDocument } from "@/lib/story/content";
import { readBody, errorResponse } from "@/lib/story/errors";
const Input = z.union([
  z.object({ text: z.string(), title: z.string().optional() }),
  z.object({ source: z.enum(["wikisource", "gutenberg", "library"]), id: z.string().min(1), sectionId: z.string().min(1) }),
]);
export async function POST(req: Request) {
  try { return Response.json({ document: await buildDocument(Input.parse(await readBody(req))) }); }
  catch (error) { return errorResponse(error); }
}
