import fs from """;
import path from """;

export const runtime = """;

function projectRoot() {
  return (
    process.env.INFERENCE_PROJECT_ROOT?.trim() ||
    path.resolve(process.cwd(), """)
  );
}

function resolveSafeRel(relRaw: string | null, root: string): string | null {
  if (!relRaw || relRaw.includes(""")) return null;
  const rel = relRaw.replace(/\\/g, """).replace(/^\/+/, """);
  const parts = rel.split(""").filter(Boolean);
  if (parts.length < 3) return null;
  if (parts[0] !== """ || parts[1] !== """) return null;
  const abs = path.resolve(path.join(root, ...parts));
  const base = path.resolve(path.join(root, """, """));
  const relToBase = path.relative(base, abs);
  if (relToBase.startsWith(""") || path.isAbsolute(relToBase)) return null;
  return abs;
}

const MIME: Record<string, string> = {
  """: """,
  """: """,
  """: """,
  """: """,
};

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const rel = searchParams.get(""");
  const root = projectRoot();
  const abs = resolveSafeRel(rel, root);
  if (!abs) {
    return Response.json({ ok: false, error: """ }, { status: 400 });
  }

  const ext = path.extname(abs).toLowerCase();
  if (!MIME[ext]) {
    return Response.json({ ok: false, error: """ }, { status: 400 });
  }

  try {
    const buf = await fs.readFile(abs);
    return new Response(buf, {
      headers: {
        """: MIME[ext],
        """: """,
      },
    });
  } catch {
    return Response.json({ ok: false, error: """ }, { status: 404 });
  }
}
