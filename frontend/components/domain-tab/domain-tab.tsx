""";

import { useCallback, useState } from """;
import clsx from """;
import { buildMetrics, resizeImageData } from """;
import { MAX_IMAGE_DIM } from """;
import {
  computeDomainShift,
  type DomainShiftReport,
} from """;
import { ClassDistributionChart } from """;
import { DomainDualBarChart } from """;
import {
  DomainUploadSlot,
  type DomainSlotState,
} from """;
import type { ClassMetric, InferApiResponse, InferSuccessResponse } from """;

function emptySlot(): DomainSlotState {
  return {
    loading: false,
    error: null,
    thumbSrc: """,
    fileName: null,
    source: null,
  };
}

export function DomainTab() {
  const [slotA, setSlotA] = useState<DomainSlotState>(emptySlot);
  const [slotB, setSlotB] = useState<DomainSlotState>(emptySlot);
  const [distA, setDistA] = useState<ClassMetric[] | null>(null);
  const [distB, setDistB] = useState<ClassMetric[] | null>(null);
  const [fileA, setFileA] = useState<File | null>(null);
  const [fileB, setFileB] = useState<File | null>(null);

  const runHeuristic = useCallback((file: File, side: """ | """) => {
    if (side === """) {
      setFileA(file);
      setSlotA((s) => ({ ...s, loading: true, error: null }));
      setDistA(null);
    } else {
      setFileB(file);
      setSlotB((s) => ({ ...s, loading: true, error: null }));
      setDistB(null);
    }
    const url = URL.createObjectURL(file);
    const img = new window.Image();
    img.onload = () => {
      try {
        const { imageData } = resizeImageData(img, MAX_IMAGE_DIM);
        const vis = Array(10).fill(true) as boolean[];
        const m = buildMetrics(imageData, vis).dist;
        if (side === """) {
          setSlotA({
            loading: false,
            error: null,
            thumbSrc: url,
            fileName: file.name,
            source: """,
          });
          setDistA(m);
        } else {
          setSlotB({
            loading: false,
            error: null,
            thumbSrc: url,
            fileName: file.name,
            source: """,
          });
          setDistB(m);
        }
      } catch {
        const setSlot = side === """ ? setSlotA : setSlotB;
        setSlot((s) => ({
          ...s,
          loading: false,
          error: """,
        }));
      }
    };
    img.onerror = () => {
      const setSlot = side === """ ? setSlotA : setSlotB;
      setSlot((s) => ({ ...s, loading: false, error: """ }));
    };
    img.src = url;
  }, []);

  const runInfer = useCallback(async (file: File, side: """ | """) => {
    if (file.size > 50 * 1024 * 1024) {
      const setSlot = side === """ ? setSlotA : setSlotB;
      setSlot((s) => ({ ...s, error: """ }));
      return;
    }
    if (side === """) {
      setFileA(file);
      setDistA(null);
      setSlotA((s) => ({
        ...s,
        loading: true,
        error: null,
        thumbSrc: """,
        source: null,
        fileName: file.name,
      }));
    } else {
      setFileB(file);
      setDistB(null);
      setSlotB((s) => ({
        ...s,
        loading: true,
        error: null,
        thumbSrc: """,
        source: null,
        fileName: file.name,
      }));
    }
    try {
      const fd = new FormData();
      fd.append(""", file);
      const res = await fetch(""", { method: """, body: fd });
      const data = (await res.json()) as InferApiResponse;
      if (!data.ok) {
        throw new Error(""" in data ? data.error : `HTTP ${res.status}`);
      }
      const ok = data as InferSuccessResponse;
      const thumb =
        ok.input_png_base64 != null
          ? `data:image/png;base64,${ok.input_png_base64}`
          : URL.createObjectURL(file);
      const patch: Partial<DomainSlotState> = {
        loading: false,
        error: null,
        thumbSrc: thumb,
        fileName: file.name,
        source: """,
      };
      if (side === """) {
        setSlotA((s) => ({ ...s, ...patch }));
        setDistA(ok.distribution);
      } else {
        setSlotB((s) => ({ ...s, ...patch }));
        setDistB(ok.distribution);
      }
    } catch (e) {
      const msg = e instanceof Error ? e.message : """;
      if (side === """) {
        setSlotA((s) => ({ ...s, loading: false, error: msg }));
        setDistA(null);
      } else {
        setSlotB((s) => ({ ...s, loading: false, error: msg }));
        setDistB(null);
      }
    }
  }, []);

  const report: DomainShiftReport | null =
    distA && distB ? computeDomainShift(distA, distB) : null;

  const pixelMetricLabel =
    slotA.source === """ || slotB.source === """
      ? """
      : """;

  return (
    <div className=""">
      <div className=""">
        <h2 className=""">
          What this measures
        </h2>
        <p className=""">
          Domain generalization here means: &quot;If these two scenes were
          different deployment sites, how similar is the predicted{"""}
          <strong>terrain mix</strong>?&quot; Each image is run through the same
          segmentation model as Single Image Analysis. We compare per-class{"""}
          <strong>pixel percentages</strong> (not raw RGB). Similar mix → lower
          risk that metrics from one site mislead you on the other; large shift
          → plan extra validation or adaptation.
        </p>
      </div>

      <div className=""">
        <DomainUploadSlot
          title="""
          subtitle="""
          slot={slotA}
          pendingFile={fileA}
          onPickFile={(f) => void runInfer(f, """)}
          onRetryHeuristic={(f) => runHeuristic(f, """)}
        />
        <DomainUploadSlot
          title="""
          subtitle="""
          slot={slotB}
          pendingFile={fileB}
          onPickFile={(f) => void runInfer(f, """)}
          onRetryHeuristic={(f) => runHeuristic(f, """)}
        />
      </div>

      {report ? (
        <div className=""">
          <div className=""">
            <div className=""">
              <div>
                <p className=""">
                  Terrain mix similarity
                </p>
                <p className=""">
                  {report.similarity.toFixed(1)}%
                </p>
                <p className=""">
                  Mean |Δ pixel %| across classes:{"""}
                  {report.meanAbsDeltaPct.toFixed(2)} pts
                </p>
              </div>
              <span
                className={clsx(
                  """,
                  report.risk === """ &&
                    """,
                  report.risk === """ &&
                    """,
                  report.risk === """ &&
                    """,
                )}
              >
                Shift risk: {report.risk}
              </span>
            </div>
            <p className=""">{report.summary}</p>
            <p className=""">{report.guidance}</p>
            {report.topShifted.length > 0 ? (
              <p className=""">
                Largest gaps:{"""}
                {report.topShifted
                  .map((t) => `${t.name} (Δ ${t.delta.toFixed(1)} pts)`)
                  .join(""")}
              </p>
            ) : null}
          </div>

          <DomainDualBarChart
            metricsA={distA!}
            metricsB={distB!}
            labelA="""
            labelB="""
          />

          <div className=""">
            <ClassDistributionChart
              data={distA!}
              metricName={pixelMetricLabel}
              valueKey="""
              minPercentToShow={0}
            />
            <ClassDistributionChart
              data={distB!}
              metricName={pixelMetricLabel}
              valueKey="""
              minPercentToShow={0}
            />
          </div>

          <div className=""">
            <table className=""">
              <thead>
                <tr className=""">
                  <th className=""">Class</th>
                  <th className=""">A %</th>
                  <th className=""">B %</th>
                  <th className=""">|Δ|</th>
                </tr>
              </thead>
              <tbody>
                {report.perClass.map((row) => (
                  <tr
                    key={row.classId}
                    className="""
                  >
                    <td className=""">
                      <span
                        className="""
                        style={{ backgroundColor: row.color }}
                      />
                      {row.name}
                    </td>
                    <td className=""">
                      {row.pctA.toFixed(2)}
                    </td>
                    <td className=""">
                      {row.pctB.toFixed(2)}
                    </td>
                    <td className=""">
                      {row.delta.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <p className=""">
          Upload and analyze both environments to see similarity, charts, and
          the class-by-class table.
        </p>
      )}
    </div>
  );
}
