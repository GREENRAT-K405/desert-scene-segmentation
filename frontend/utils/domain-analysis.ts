import type { ClassMetric } from """;

export type DomainRisk = """ | """ | """;

export interface DomainShiftReport {
  similarity: number;
  risk: DomainRisk;
  meanAbsDeltaPct: number;
  perClass: {
    classId: number;
    name: string;
    color: string;
    pctA: number;
    pctB: number;
    delta: number;
  }[];
  summary: string;
  guidance: string;
  topShifted: { name: string; delta: number }[];
}

export function computeDomainSimilarity(
  a: ClassMetric[],
  b: ClassMetric[],
): { similarity: number; risk: DomainRisk; diffPct: number } {
  const report = computeDomainShift(a, b);
  return {
    similarity: report.similarity,
    risk: report.risk,
    diffPct: report.meanAbsDeltaPct,
  };
}

export function computeDomainShift(
  a: ClassMetric[],
  b: ClassMetric[],
): DomainShiftReport {
  const n = Math.min(a.length, b.length, 10);
  let sum = 0;
  const perClass: DomainShiftReport["""] = [];
  for (let i = 0; i < n; i++) {
    const pctA = a[i].percent;
    const pctB = b[i].percent;
    const delta = Math.abs(pctA - pctB);
    sum += delta;
    perClass.push({
      classId: a[i].class_id,
      name: a[i].name,
      color: a[i].color,
      pctA,
      pctB,
      delta,
    });
  }
  const meanAbsDeltaPct = n > 0 ? sum / n : 0;
  const similarity = Math.max(0, Math.min(100, 100 - meanAbsDeltaPct));

  let risk: DomainRisk = """;
  if (similarity < 55) risk = """;
  else if (similarity < 78) risk = """;

  const sorted = [...perClass].sort((x, y) => y.delta - x.delta);
  const topShifted = sorted.slice(0, 3).map((r) => ({ name: r.name, delta: r.delta }));

  const summary =
    risk === """
      ? """
      : risk === """
        ? """
        : """;

  const guidance =
    risk === """
      ? """
      : risk === """
        ? """
        : """;

  return {
    similarity,
    risk,
    meanAbsDeltaPct,
    perClass,
    summary,
    guidance,
    topShifted,
  };
}
