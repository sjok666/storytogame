import { z } from "zod";
import { buildDocument, detectLanguage, validateText } from "@/lib/story/content";
import { compileStory, type CompileProgress } from "@/lib/story/compiler";
import { StoryDocumentSchema } from "@/lib/story/schema";
import { saveSpec, getDoc } from "@/lib/story/spec-store";
import { initState } from "@/lib/story/runtime";
import { toPublicSpec, type StoryDocument } from "@/lib/story/types";
import { errorResponse, readBody, StoryError } from "@/lib/story/errors";

const Input = z.object({ document: StoryDocumentSchema.optional(), text: z.string().optional(), title: z.string().optional(), language: z.enum(["en", "zh"]).optional() });
function chunk(event: string, data: unknown) { return new TextEncoder().encode(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`); }
export async function POST(req: Request) {
  let doc: StoryDocument; let language: "en" | "zh";
  try {
    const body = Input.parse(await readBody(req));
    if (body.document) { doc = body.document; validateText(doc.paragraphs.map(p => p.text).join("\n\n")); }
    else doc = await buildDocument({ text: body.text, title: body.title });
    if (new Set(doc.paragraphs.map(p => p.id)).size !== doc.paragraphs.length) throw new StoryError("Paragraph IDs must be unique.", "bad_request");
    language = body.language ?? detectLanguage(doc.paragraphs.map(p => p.text).join("\n"));
  } catch (error) { return errorResponse(error); }
  const specId = `spec-${crypto.randomUUID()}`;
  const stream = new ReadableStream({
    async start(controller) {
      try {
        const { spec, mock } = await compileStory(doc, { specId, language, onProgress: (p: CompileProgress) => controller.enqueue(chunk("progress", p)) });
        // A fallback belongs to its bundled source, never to an unrelated imported story.
        if (!mock) saveSpec(spec, doc);
        else if (!getDoc(spec.meta.id)) throw new Error("Demo source is unavailable");
        controller.enqueue(chunk("done", { spec: toPublicSpec(spec), state: initState(spec), mock, specId: spec.meta.id }));
      } catch { controller.enqueue(chunk("error", { error: "The case could not be compiled.", code: "compile_failed" })); }
      finally { controller.close(); }
    },
  });
  return new Response(stream, { headers: { "Content-Type": "text/event-stream; charset=utf-8", "Cache-Control": "no-cache, no-transform", Connection: "keep-alive" } });
}
