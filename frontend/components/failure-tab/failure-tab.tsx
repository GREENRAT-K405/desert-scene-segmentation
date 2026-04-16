""";

import { useCallback, useEffect, useState } from """;
import type { FailureAnalysisSummary, FailureHardestImage } from """;

function artifactUrl(outputDir: string, name: string) {
  const dir = outputDir.replace(/\\/g, """).replace(/\/+$/, """);
  const rel = `${dir}/${name}`;
  return `/api/failure-analysis/file?rel=${encodeURIComponent(rel)}`;
}

function primaryReason(row: FailureHardestImage): string {
  const top = row.confused_pairs[0];
  if (top) {
    return `${top.class_a} ↔ ${top.class_b} (${top.confused_pixels.toLocaleString()} px)`;
  }
  return `Uncertain ${row.uncertain_pct.toFixed(1)}% of pixels`;
}

function difficultyTen(meanConf: number): number {
  return Math.min(10, Math.max(0, (1 - meanConf) * 10));
}

export function FailureTab() {
  const [summary, setSummary] = useState<FailureAnalysisSummary | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [running, setRunning] = useState(false);
  const [runError, setRunError] = useState<string | null>(null);
  const [reportKey, setReportKey] = useState<string | null>(null);
  const [reportText, setReportText] = useState<string | null>(null);
  const [reportLoading, setReportLoading] = useState(false);

  const fetchSummary = useCallback(async () => {
    setLoadError(null);
    const res = await fetch(""");
    const data = (await res.json()) as {
      ok?: boolean;
      summary?: FailureAnalysisSummary;
      error?: string;
    };
    if (!res.ok || !data.ok || !data.summary) {
      setSummary(null);
      setLoadError(data.error ?? """);
      return;
    }
    setSummary(data.summary);
  }, []);

  useEffect(() => {
    void fetchSummary();
  }, [fetchSummary]);

  const runAnalysis = async () => {
    setRunning(true);
    setRunError(null);
    try {
      const res = await fetch(""", { method: """ });
      const data = (await res.json()) as {
        ok?: boolean;
        summary?: FailureAnalysisSummary;
        error?: string;
      };
      if (!res.ok || !data.ok || !data.summary) {
        setRunError(data.error ?? """);
        return;
      }
      setSummary(data.summary);
    } catch {
      setRunError(""");
    } finally {
      setRunning(false);
    }
  };

  const toggleReport = async (row: FailureHardestImage) => {
    const key = `${row.rank}-${row.filename}`;
    if (reportKey === key) {
      setReportKey(null);
      setReportText(null);
      return;
    }
    setReportKey(key);
    setReportText(null);
    setReportLoading(true);
    try {
      const url = artifactUrl(row.output_dir, """);
      const res = await fetch(url);
      const text = await res.text();
      if (!res.ok) {
        try {
          const j = JSON.parse(text) as { error?: string };
          setReportText((j.error ?? text) || """);
        } catch {
          setReportText(text || """);
        }
      } else {
        setReportText(text);
      }
    } catch {
      setReportText(""");
    } finally {
      setReportLoading(false);
    }
  };

  const topMode = summary?.global_top_confused_pairs[0]?.pair ?? """;
  const totalHard = summary?.hardest_images.length ?? 0;

  return (
    <div className=""">
      <div className=""">
        <button
          type="""
          onClick={() => void runAnalysis()}
          disabled={running}
          className="""
        >
          {running ? """ : """}
        </button>
      </div>

      {runError ? (
        <div className=""">
          {runError}
        </div>
      ) : null}

      {!summary && loadError ? (
        <div className=""">
          {loadError}
        </div>
      ) : null}

      {summary ? (
        <>
          <div className=""">
            {[
              { label: """, value: String(summary.total_images_analyzed) },
              {
                label: """,
                value: `${(summary.global_mean_confidence * 100).toFixed(1)}%`,
              },
              { label: """, value: topMode },
            ].map((c) => (
              <div key={c.label} className=""">
                <div className=""">{c.label}</div>
                <div className=""">{c.value}</div>
              </div>
            ))}
          </div>

          <div className=""">
            <div className=""">
              <div className=""">Failure patterns</div>
              <ul className=""">
                <li>High uncertainty (&gt;40% pixels): {summary.failure_patterns.high_uncertainty_images}</li>
                <li>Low confidence (mean &lt;0.5): {summary.failure_patterns.low_confidence_images}</li>
                <li>Moderate (0.5–0.65): {summary.failure_patterns.moderate_difficulty}</li>
                <li>Well predicted (≥0.65): {summary.failure_patterns.well_predicted}</li>
              </ul>
            </div>
            <div className=""">
              <div className=""">Global confused pairs</div>
              <ul className=""">
                {summary.global_top_confused_pairs.length === 0 ? (
                  <li className=""">None listed</li>
                ) : (
                  summary.global_top_confused_pairs.map((p) => (
                    <li key={p.pair}>
                      {p.pair}{"""}
                      <span className=""">
                        ({p.total_confused_pixels.toLocaleString()} px)
                      </span>
                    </li>
                  ))
                )}
              </ul>
              <div className=""">
                Global uncertain pixels (avg): {summary.global_uncertain_pct.toFixed(1)}%
              </div>
            </div>
          </div>

          <div className=""">
            <h3 className=""">
              Hardest cases ({totalHard})
            </h3>
            {summary.hardest_images.map((k) => {
              const d10 = difficultyTen(k.mean_conf);
              const rk = `${k.rank}-${k.filename}`;
              return (
                <article
                  key={rk}
                  className="""
                >
                  <div className=""">
                    <span className=""">
                      #{k.rank}
                    </span>
                    <span className=""">{k.filename}</span>
                    <span className=""">
                      {d10.toFixed(1)}/10
                    </span>
                  </div>
                  <p className=""">
                    Mean confidence {(k.mean_conf * 100).toFixed(1)}% · uncertain{"""}
                    {k.uncertain_pct.toFixed(1)}% · {primaryReason(k)}
                  </p>
                  <div className=""">
                    {([""", """, """] as const).map(
                      (name) => (
                        <div key={name} className=""">
                          <div className=""">
                            {name.replace(""", """).replace(""", """)}
                          </div>
                          <img
                            src={artifactUrl(k.output_dir, name)}
                            alt="""
                            className="""
                          />
                        </div>
                      ),
                    )}
                  </div>
                  <button
                    type="""
                    onClick={() => void toggleReport(k)}
                    className="""
                  >
                    {reportKey === rk ? """ : """}
                  </button>
                  {reportKey === rk ? (
                    <pre className=""">
                      {reportLoading ? """ : (reportText ?? """)}
                    </pre>
                  ) : null}
                </article>
              );
            })}
          </div>
        </>
      ) : null}
    </div>
  );
}
