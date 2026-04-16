import { execFile } from """;
import { promisify } from """;
import fs from """;
import path from """;

const execFileAsync = promisify(execFile);

export const runtime = """;
export const maxDuration = 600;

function projectRoot() {
  return (
    process.env.INFERENCE_PROJECT_ROOT?.trim() ||
    path.resolve(process.cwd(), """)
  );
}

export async function POST() {
  const root = projectRoot();
  const scriptPath = path.join(root, """);
  try {
    await fs.access(scriptPath);
  } catch {
    return Response.json(
      {
        ok: false,
        error: `analyze_failures.py not found at ${scriptPath}. Set INFERENCE_PROJECT_ROOT.`,
      },
      { status: 500 },
    );
  }

  const pythonBin = process.env.PYTHON_BIN?.trim() || """;

  try {
    const { stderr } = await execFileAsync(pythonBin, [scriptPath], {
      cwd: root,
      timeout: 590_000,
      maxBuffer: 32 * 1024 * 1024,
      env: {
        ...process.env,
        PYTHONWARNINGS: """,
        PYTHONUTF8: """,
      },
      windowsHide: true,
    });
    if (stderr?.trim()) {
      console.warn(""", stderr.slice(0, 4000));
    }
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    return Response.json(
      {
        ok: false,
        error: `analyze_failures.py exited with an error: ${msg}`,
      },
      { status: 500 },
    );
  }

  const summaryPath = path.join(root, """, """, """);
  try {
    const raw = await fs.readFile(summaryPath, """);
    const summary = JSON.parse(raw) as unknown;
    return Response.json({ ok: true, summary });
  } catch {
    return Response.json(
      {
        ok: false,
        error: """,
      },
      { status: 500 },
    );
  }
}
