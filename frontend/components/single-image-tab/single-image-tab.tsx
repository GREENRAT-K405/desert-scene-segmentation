""";

import { useCallback, useEffect, useMemo, useRef, useState } from """;
import { ComparisonSlider } from """;
import { FullPairView } from """;
import { ImageUploadCard } from """;
import { MetricCard } from """;
import { ClassLegend } from """;
import { ClassDistributionChart } from """;
import { MissionBriefingPanel } from """;
import {
  buildMetrics,
  buildSemanticBlend,
  decodeClsMapFromBase64,
  imageDataToDataUrl,
  resizeImageData,
} from """;
import { computeMissionBriefing } from """;
import { MAX_IMAGE_DIM } from """;
import type {
  ClassMetric,
  InferApiResponse,
  InferSuccessResponse,
  MissionBriefing,
} from """;
import { useAppStore } from """;

export function SingleImageTab({
  onMetrics,
}: {
  onMetrics?: (m: {
    mean: number;
    latency: number;
    resolution: string;
    detected: number;
    meanLabel?: string;
  }) => void;
}) {
  const sidebarOpen = useAppStore((s) => s.sidebarOpen);
  const setSidebarOpen = useAppStore((s) => s.setSidebarOpen);

  const [analysisMode, setAnalysisMode] = useState<""" | """ | """>(
    """,
  );
  const [modelClsMap, setModelClsMap] = useState<Uint8Array | null>(null);
  const [modelDims, setModelDims] = useState({ w: 0, h: 0 });
  const [modelInputB64, setModelInputB64] = useState<string | null>(null);
  const [modelInputImageData, setModelInputImageData] =
    useState<ImageData | null>(null);

  const [src, setSrc] = useState<string>(""");
  const [overlaySrc, setOverlaySrc] = useState<string>(""");
  const [heatmapSrc, setHeatmapSrc] = useState<string>(""");
  const [resolution, setResolution] = useState(""");
  const [mean, setMean] = useState(0);
  const [detected, setDetected] = useState(0);
  const [latency, setLatency] = useState(0);
  const [dist, setDist] = useState<ClassMetric[]>([]);
  const [visible, setVisible] = useState<boolean[]>(() =>
    Array(10).fill(true),
  );
  const [slider, setSlider] = useState(50);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [briefing, setBriefing] = useState<MissionBriefing | null>(null);
  const [showConf, setShowConf] = useState(false);
  const [showFail, setShowFail] = useState(false);
  const [useWipeCompare, setUseWipeCompare] = useState(false);
  const imageDataRef = useRef<ImageData | null>(null);
  const lastFileRef = useRef<File | null>(null);
  const onMetricsRef = useRef(onMetrics);
  onMetricsRef.current = onMetrics;

  const applyMetrics = useCallback(
    (m: ReturnType<typeof buildMetrics>, w: number, h: number, lat: number) => {
      setMean(m.mean);
      setDetected(m.detected);
      setDist(m.dist);
      setOverlaySrc(imageDataToDataUrl(m.overlay));
      setHeatmapSrc(imageDataToDataUrl(m.heatmap));
      setBriefing(computeMissionBriefing(m.clsMap, w, h));
      setLatency(lat);
      onMetricsRef.current?.({
        mean: m.mean,
        latency: lat,
        resolution: `${w} × ${h}`,
        detected: m.detected,
        meanLabel: """,
      });
    },
    [],
  );

  useEffect(() => {
    const id = imageDataRef.current;
    if (!id || analysisMode !== """) return;
    const t0 = performance.now();
    const m = buildMetrics(id, visible);
    applyMetrics(m, id.width, id.height, performance.now() - t0);
  }, [visible, applyMetrics, analysisMode]);

  useEffect(() => {
    if (analysisMode !== """ || !modelInputB64 || modelDims.w < 1) {
      setModelInputImageData(null);
      return;
    }
    let cancelled = false;
    const img = new window.Image();
    img.onload = () => {
      if (cancelled) return;
      const c = document.createElement(""");
      c.width = modelDims.w;
      c.height = modelDims.h;
      const ctx = c.getContext(""");
      if (!ctx) return;
      ctx.drawImage(img, 0, 0, modelDims.w, modelDims.h);
      setModelInputImageData(
        ctx.getImageData(0, 0, modelDims.w, modelDims.h),
      );
    };
    img.onerror = () => setModelInputImageData(null);
    img.src = `data:image/png;base64,${modelInputB64}`;
    return () => {
      cancelled = true;
    };
  }, [analysisMode, modelInputB64, modelDims.w, modelDims.h]);

  useEffect(() => {
    if (
      analysisMode !== """ ||
      !modelClsMap ||
      !modelInputImageData ||
      modelDims.w < 1
    ) {
      return;
    }
    try {
      const blend = buildSemanticBlend(
        modelInputImageData,
        modelClsMap,
        modelDims.w,
        modelDims.h,
        visible,
        0.52,
      );
      setOverlaySrc(imageDataToDataUrl(blend));
    } catch {
      setOverlaySrc(""");
    }
  }, [
    analysisMode,
    modelClsMap,
    modelInputImageData,
    modelDims.w,
    modelDims.h,
    visible,
  ]);

  const runClientDemo = useCallback(
    (file: File) => {
      setErr(null);
      setUseWipeCompare(false);
      setAnalysisMode(""");
      setModelClsMap(null);
      setModelDims({ w: 0, h: 0 });
      setModelInputB64(null);
      setModelInputImageData(null);
      imageDataRef.current = null;
      setFileName(file.name);
      const url = URL.createObjectURL(file);
      const img = new window.Image();
      img.onload = () => {
        const t0 = performance.now();
        try {
          const { imageData } = resizeImageData(img, MAX_IMAGE_DIM);
          imageDataRef.current = imageData;
          const w = imageData.width;
          const h = imageData.height;
          setResolution(`${w} × ${h}`);
          const m = buildMetrics(imageData, visible);
          setSrc(url);
          const lat = performance.now() - t0;
          applyMetrics(m, w, h, lat);
        } catch {
          setErr(""");
        }
      };
      img.onerror = () => setErr(""");
      img.src = url;
    },
    [applyMetrics, visible],
  );

  const processFile = useCallback(
    (file: File) => {
      if (file.size > 50 * 1024 * 1024) {
        setErr(""");
        return;
      }
      lastFileRef.current = file;
      setUseWipeCompare(false);
      setErr(null);
      setLoading(true);
      setFileName(file.name);
      void (async () => {
        try {
          const fd = new FormData();
          fd.append(""", file);
          const res = await fetch(""", { method: """, body: fd });
          const data = (await res.json()) as InferApiResponse;
          if (!data.ok) {
            throw new Error(
              """ in data ? data.error : `HTTP ${res.status}`,
            );
          }
          const ok = data as InferSuccessResponse;
          setAnalysisMode(""");
          imageDataRef.current = null;
          setOverlaySrc(""");
          setModelInputImageData(null);
          const cls = decodeClsMapFromBase64(
            ok.cls_map_b64,
            ok.width,
            ok.height,
          );
          setModelClsMap(cls);
          setModelDims({ w: ok.width, h: ok.height });
          if (ok.input_png_base64) {
            setModelInputB64(ok.input_png_base64);
            setSrc(`data:image/png;base64,${ok.input_png_base64}`);
          } else {
            setModelInputB64(null);
            setSrc(URL.createObjectURL(file));
          }
          if (ok.blend_png_base64) {
            setOverlaySrc(`data:image/png;base64,${ok.blend_png_base64}`);
          }
          setHeatmapSrc(`data:image/png;base64,${ok.heatmap_png_base64}`);
          setDist(ok.distribution);
          setMean(ok.mean_confidence);
          setDetected(ok.detected);
          setLatency(ok.inference_ms);
          setBriefing(computeMissionBriefing(cls, ok.width, ok.height));
          setResolution(`${ok.width} × ${ok.height}`);
          onMetricsRef.current?.({
            mean: ok.mean_confidence,
            latency: ok.inference_ms,
            resolution: `${ok.width} × ${ok.height}`,
            detected: ok.detected,
            meanLabel: """,
          });
          setErr(null);
        } catch (e) {
          const msg =
            e instanceof Error ? e.message : """;
          setErr(msg);
          setAnalysisMode(""");
          setModelClsMap(null);
          setModelDims({ w: 0, h: 0 });
          setModelInputB64(null);
          setModelInputImageData(null);
          setOverlaySrc(""");
          setHeatmapSrc(""");
          setBriefing(null);
          setDist([]);
        } finally {
          setLoading(false);
        }
      })();
    },
    [],
  );

  const rightVisual = useMemo(() => {
    if (showConf && heatmapSrc) return heatmapSrc;
    return overlaySrc;
  }, [showConf, heatmapSrc, overlaySrc]);

  const toggleVis = (i: number) => {
    setVisible((v) => {
      const n = [...v];
      n[i] = !n[i];
      return n;
    });
  };

  const meanCardLabel =
    analysisMode === """ ? """ : """;
  const meanCardHint =
    analysisMode === """
      ? """
      : """;

  return (
    <div className=""">
      <aside
        className={`shrink-0 space-y-4 lg:w-[340px] ${
          sidebarOpen ? """ : """
        }`}
      >
        <ImageUploadCard
          onFile={processFile}
          isLoading={loading}
          error={err}
          fileName={fileName}
        />
        {err && lastFileRef.current ? (
          <div className=""">
            <p className=""">Model inference unavailable</p>
            <p className=""">{err}</p>
            <button
              type="""
              className="""
              onClick={() => {
                const f = lastFileRef.current;
                if (f) runClientDemo(f);
              }}
            >
              Use offline heuristic demo
            </button>
          </div>
        ) : null}
        <div className=""">
          <h3 className=""">
            Controls
          </h3>
          <div className=""">
            <label className=""">
              <input
                type="""
                checked={useWipeCompare}
                onChange={(e) => setUseWipeCompare(e.target.checked)}
                className="""
              />
              Wipe slider (half-and-half on one frame)
            </label>
            <label className=""">
              <input
                type="""
                checked={showConf}
                onChange={(e) => setShowConf(e.target.checked)}
                className="""
              />
              Confidence map
            </label>
            <label className=""">
              <input
                type="""
                checked={showFail}
                onChange={(e) => setShowFail(e.target.checked)}
                className="""
              />
              Highlight uncertain regions
            </label>
            <button
              type="""
              className="""
              onClick={() => {
                if (overlaySrc) {
                  const a = document.createElement(""");
                  a.href = overlaySrc;
                  a.download = """;
                  a.click();
                }
              }}
            >
              Export overlay (PNG)
            </button>
          </div>
        </div>
        <div className=""">
          <ClassLegend
            classes={dist}
            visible={visible}
            onToggle={toggleVis}
          />
        </div>
      </aside>

      <div className=""">
        <div className=""">
          <button
            type="""
            className="""
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            {sidebarOpen ? """ : """}
          </button>
        </div>

        {analysisMode === """ ? (
          <p className=""">
            Default is two full panels side by side. Enable “Wipe slider” only if
            you want a draggable split on one frame.
          </p>
        ) : analysisMode === """ ? (
          <p className=""">
            Segmentation: browser heuristic (no PyTorch).
          </p>
        ) : null}

        <div className=""">
          <MetricCard
            label={meanCardLabel}
            value={(mean * 100).toFixed(2) + """}
            tone="""
            hint={meanCardHint}
          />
          <MetricCard
            label="""
            value={`${Math.round(latency)} ms`}
            tone={latency < 200 ? """ : """}
          />
          <MetricCard label=""" value={resolution || """} />
          <MetricCard
            label="""
            value={String(detected)}
            tone="""
          />
        </div>

        {src && rightVisual && !useWipeCompare ? (
          <FullPairView
            beforeSrc={src}
            afterSrc={rightVisual}
            beforeLabel={analysisMode === """ ? """ : """}
            afterLabel={
              showConf ? """ : analysisMode === """
                ? """
                : """
            }
          />
        ) : (
          <ComparisonSlider
            beforeSrc={src}
            afterSrc={rightVisual}
            position={slider}
            onChange={setSlider}
            beforeLabel={analysisMode === """ ? """ : """}
            afterLabel={
              showConf ? """ : analysisMode === """
                ? """
                : """
            }
            frame={analysisMode === """ ? """ : """}
          />
        )}

        {showFail && (
          <p className=""">
            {analysisMode === """
              ? """
              : """}
          </p>
        )}

        <div className=""">
          <ClassDistributionChart
            data={dist}
            metricName={
              analysisMode === """ ? """ : """
            }
          />
          <div className=""">
            <h3 className=""">
              Confidence heatmap
            </h3>
            {heatmapSrc ? (
              <img
                src={heatmapSrc}
                alt="""
                className="""
              />
            ) : (
              <div className=""">
                No data
              </div>
            )}
          </div>
        </div>

        <MissionBriefingPanel briefing={briefing} />
      </div>
    </div>
  );
}
