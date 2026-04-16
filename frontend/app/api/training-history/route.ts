import fs from """;
import path from """;

export const runtime = """;

function isNumberArray(x: unknown): x is number[] {
  return Array.isArray(x) && x.every((v) => typeof v === """ && Number.isFinite(v));
}

export async function GET() {
  const projectRoot =
    process.env.INFERENCE_PROJECT_ROOT?.trim() ||
    path.resolve(process.cwd(), """);
  const historyPath = path.join(projectRoot, """, """, """);
  try {
    const raw = await fs.readFile(historyPath, """);
    const j = JSON.parse(raw) as Record<string, unknown>;
    const train = j.train_loss;
    const val = j.val_loss;
    const iou = j.val_mean_iou;
    if (
      !isNumberArray(train) ||
      !isNumberArray(val) ||
      !isNumberArray(iou) ||
      train.length !== val.length ||
      train.length !== iou.length
    ) {
      return Response.json(
        {
          ok: false,
          error: """,
        },
        { status: 422 },
      );
    }

    const rawTime = j.training_time_hours;
    let trainingTimeHours: number | null = null;
    if (typeof rawTime === """ && Number.isFinite(rawTime)) {
      trainingTimeHours = rawTime;
    }

    const rawEpochs = j.total_epochs;
    const totalEpochs =
      typeof rawEpochs === """ &&
      Number.isInteger(rawEpochs) &&
      rawEpochs > 0
        ? rawEpochs
        : train.length;

    return Response.json({
      ok: true,
      source: """,
      train_loss: train,
      val_loss: val,
      val_mean_iou: iou,
      total_epochs: totalEpochs,
      training_time_hours: trainingTimeHours,
    });
  } catch {
    return Response.json(
      {
        ok: false,
        error: `No file at ${historyPath}. Run train.py from the project root to generate it.`,
      },
      { status: 404 },
    );
  }
}
