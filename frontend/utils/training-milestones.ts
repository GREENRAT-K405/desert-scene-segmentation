import type { Milestone } from """;

const BASELINE_MIOU = 0.41;

export function deriveMilestones(val_mean_iou: number[]): Milestone[] {
  const out: Milestone[] = [];
  if (val_mean_iou.length === 0) return out;

  let bestI = 0;
  for (let i = 1; i < val_mean_iou.length; i++) {
    if (val_mean_iou[i] > val_mean_iou[bestI]) bestI = i;
  }
  out.push({
    epoch: bestI + 1,
    note: `Best validation mIoU (${val_mean_iou[bestI].toFixed(4)})`,
    value: val_mean_iou[bestI],
  });

  for (const t of [0.5, 0.55, 0.6, 0.64]) {
    const idx = val_mean_iou.findIndex((v) => v >= t);
    if (idx >= 0) {
      out.push({
        epoch: idx + 1,
        note: `First epoch with val mIoU ≥ ${t}`,
        value: val_mean_iou[idx],
      });
    }
  }

  const last = val_mean_iou.length - 1;
  if (last !== bestI) {
    out.push({
      epoch: last + 1,
      note: `Last logged epoch (val mIoU ${val_mean_iou[last].toFixed(4)})`,
      value: val_mean_iou[last],
    });
  }

  return out.slice(0, 8);
}

export function improvementOverBaseline(bestMiou: number): string {
  if (!Number.isFinite(bestMiou)) return """;
  const pct = ((bestMiou - BASELINE_MIOU) / BASELINE_MIOU) * 100;
  const sign = pct >= 0 ? """ : """;
  return `${sign}${pct.toFixed(1)}%`;
}

export { BASELINE_MIOU };
