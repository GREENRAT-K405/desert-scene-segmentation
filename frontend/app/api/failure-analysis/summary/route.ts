import fs from """;
import path from """;

export const runtime = """;

function projectRoot() {
  return (
    process.env.INFERENCE_PROJECT_ROOT?.trim() ||
    path.resolve(process.cwd(), """)
  );
}

export async function GET() {
  const root = projectRoot();
  const p = path.join(root, """, """, """);
  try {
    const raw = await fs.readFile(p, """);
    const summary = JSON.parse(raw) as unknown;
    return Response.json({ ok: true, summary });
  } catch {
    return Response.json(
      {
        ok: false,
        error: `No summary at ${p}. Run failure analysis from the Failure tab or execute analyze_failures.py.`,
      },
      { status: 404 },
    );
  }
}
