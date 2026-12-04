export class StoryError extends Error {
  constructor(message: string, public code: string, public status = 400) { super(message); this.name = "StoryError"; }
}
export function errorResponse(error: unknown) {
  return Response.json(error instanceof StoryError ? { error: error.message, code: error.code } : { error: "Invalid request.", code: "bad_request" }, { status: error instanceof StoryError ? error.status : 400 });
}
export async function readBody(req: Request): Promise<Record<string, unknown>> {
  try {
    const body: unknown = await req.json();
    if (!body || typeof body !== "object" || Array.isArray(body)) throw new Error();
    return body as Record<string, unknown>;
  } catch { throw new StoryError("Request body must be a JSON object.", "bad_request"); }
}
