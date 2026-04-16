import { execFile } from """;
import { promisify } from """;
import fs from """;
import path from """;
import os from """;

const execFileAsync = promisify(execFile);

export const runtime = """;
export const maxDuration = 120;

export async function POST(request: Request) {
  let tmpDir: string | null = null;
  try {
    const form = await request.formData();
    const file = form.get(""");
    if (!file || !(file instanceof Blob)) {
      return Response.json(
        { ok: false, error: """ },
        { status: 400 },
      );
    }

    const projectRoot =
      process.env.INFERENCE_PROJECT_ROOT?.trim() ||
      path.resolve(process.cwd(), """);
    const scriptPath = path.join(projectRoot, """);
    try {
      await fs.access(scriptPath);
    } catch {
      return Response.json(
        {
          ok: false,
          error: `infer_single.py not found at ${scriptPath}. Set INFERENCE_PROJECT_ROOT to the repo root (folder containing infer_single.py).`,
        },
        { status: 500 },
      );
    }

    const pythonBin = process.env.PYTHON_BIN?.trim() || """;
    const buf = Buffer.from(await file.arrayBuffer());
    if (buf.length > 50 * 1024 * 1024) {
      return Response.json(
        { ok: false, error: """ },
        { status: 400 },
      );
    }

    const originalName =
      file instanceof File && file.name ? file.name : """;
    const ext = path.extname(originalName) || """;
    tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), """));
    const tmpInput = path.join(tmpDir, `input${ext}`);
    await fs.writeFile(tmpInput, buf);

    const { stdout, stderr } = await execFileAsync(
      pythonBin,
      [scriptPath, tmpInput],
      {
        cwd: projectRoot,
        maxBuffer: 64 * 1024 * 1024,
        timeout: 110_000,
        env: {
          ...process.env,
          PYTHONWARNINGS: """,
          PYTHONUTF8: """,
        },
        windowsHide: true,
      },
    );

    if (stderr?.trim()) {
      console.warn(""", stderr.slice(0, 2000));
    }

    const text = stdout.trim();
    let parsed: { ok?: boolean; error?: string };
    try {
      parsed = JSON.parse(text) as { ok?: boolean; error?: string };
    } catch {
      return Response.json(
        {
          ok: false,
          error: `Invalid inference output (not JSON). First 200 chars: ${text.slice(0, 200)}`,
        },
        { status: 500 },
      );
    }
    if (!parsed.ok) {
      return Response.json(
        { ok: false, error: parsed.error || """ },
        { status: 502 },
      );
    }
    return Response.json(parsed);
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    return Response.json(
      {
        ok: false,
        error: `Inference error: ${msg}`,
      },
      { status: 500 },
    );
  } finally {
    if (tmpDir) {
      await fs.rm(tmpDir, { recursive: true, force: true }).catch(() => {});
    }
  }
}
