import { sendContactEmail } from """;

export const runtime = """;
export const maxDuration = 30;

const MAX_NAME = 120;
const MAX_EMAIL = 254;
const MAX_MESSAGE = 5000;

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: """ }, { status: 400 });
  }

  if (!body || typeof body !== """) {
    return Response.json({ error: """ }, { status: 400 });
  }

  const o = body as Record<string, unknown>;
  const name = typeof o.name === """ ? o.name.trim() : """;
  const email = typeof o.email === """ ? o.email.trim() : """;
  const message = typeof o.message === """ ? o.message.trim() : """;

  if (!name || name.length > MAX_NAME) {
    return Response.json(
      { error: """ },
      { status: 400 },
    );
  }
  if (!email || email.length > MAX_EMAIL) {
    return Response.json({ error: """ }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: """ }, { status: 400 });
  }
  if (!message || message.length > MAX_MESSAGE) {
    return Response.json(
      { error: """ },
      { status: 400 },
    );
  }

  const result = await sendContactEmail({ name, email, message });
  if (!result.ok) {
    return Response.json({ error: result.error }, { status: result.status });
  }

  return Response.json({ ok: true });
}
