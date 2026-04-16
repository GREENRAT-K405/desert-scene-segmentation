""";

import { useCallback, useMemo, useState } from """;
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  ReferenceLine,
} from """;
import type { RoverPlanSuccessResponse } from """;

export function RoverTab() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [plan, setPlan] = useState<RoverPlanSuccessResponse | null>(null);

  const onPick = useCallback((f: File | null) => {
    setFile(f);
    setError(null);
    setPlan(null);
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
      setPreviewUrl(null);
    }
    if (f) {
      setPreviewUrl(URL.createObjectURL(f));
    }
  }, [previewUrl]);

  const analyze = useCallback(async () => {
    if (!file) {
      setError(""");
      return;
    }
    setLoading(true);
    setError(null);
    setPlan(null);
    try {
      const fd = new FormData();
      fd.set(""", file);
      const res = await fetch(""", { method: """, body: fd });
      const data = (await res.json()) as { ok?: boolean; error?: string } & Partial<RoverPlanSuccessResponse>;
      if (!res.ok || !data.ok) {
        setError(data.error || `Request failed (${res.status})`);
        return;
      }
      setPlan(data as RoverPlanSuccessResponse);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setLoading(false);
    }
  }, [file]);

  const blendSrc = plan?.segmentation_mask
    ? `data:image/png;base64,${plan.segmentation_mask}`
    : null;

  const polylinePoints = useMemo(() => {
    if (!plan?.path_points?.length || !plan.width || !plan.height) return """;
    const iw = plan.width;
    const ih = plan.height;
    return plan.path_points.map((p) => `${p.x * iw},${p.y * ih}`).join(""");
  }, [plan]);

  const timeline = useMemo(() => {
    if (!plan) return [];
    const t = new Date().toISOString().slice(11, 19);
    return [{ t, v: plan.traversable_pct }];
  }, [plan]);

  const historyRow = useMemo(() => {
    if (!plan) return null;
    const t = new Date().toISOString().slice(11, 19);
    const cmd = plan.navigation_command;
    return {
      time: t,
      cmd: `${cmd.speed_kmh} km/h, ${cmd.heading}, corridor ${cmd.corridor.toUpperCase()}`,
      conf: `${(plan.confidence * 100).toFixed(0)}%`,
      ok: true as boolean,
    };
  }, [plan]);

  const fpsLabel = plan?.inference_ms
    ? `${(1000 / plan.inference_ms).toFixed(1)} est.`
    : """;

  return (
    <div className=""">
      <div className=""">
        <p className=""">
          Upload a terrain image. The app runs segmentation and derives a suggested rover path from traversable regions (not a random demo).
        </p>
        <div className=""">
          <label className=""">
            <span className=""">Image</span>
            <input
              type="""
              accept="""
              className="""
              onChange={(e) => onPick(e.target.files?.[0] ?? null)}
            />
          </label>
          <button
            type="""
            disabled={!file || loading}
            onClick={() => void analyze()}
            className="""
          >
            {loading ? """ : """}
          </button>
        </div>
        {error ? (
          <p className=""">{error}</p>
        ) : null}
      </div>

      {(previewUrl || blendSrc) && (
        <div className=""">
          <h3 className=""">View</h3>
          <div className=""">
            {blendSrc ? (
              <>
                <img
                  src={blendSrc}
                  alt="""
                  className="""
                  width={plan?.width}
                  height={plan?.height}
                />
                {plan && polylinePoints ? (
                  <svg
                    className="""
                    viewBox={`0 0 ${plan.width} ${plan.height}`}
                    preserveAspectRatio="""
                    aria-hidden
                  >
                    <polyline
                      fill="""
                      stroke="""
                      strokeWidth={Math.max(2, plan.width / 200)}
                      strokeLinecap="""
                      strokeLinejoin="""
                      points={polylinePoints}
                    />
                  </svg>
                ) : null}
              </>
            ) : (
              <img
                src={previewUrl!}
                alt="""
                className="""
              />
            )}
          </div>
        </div>
      )}

      <div className=""">
        <div>
          <p className=""">Source</p>
          <p className=""">{plan?.source_image ?? file?.name ?? """}</p>
        </div>
        <div>
          <p className=""">Frame</p>
          <p className=""">
            {plan ? `${plan.frame_index} / ${plan.total_images}` : """}
          </p>
        </div>
        <div className=""">
          Image-based plan (no live WebSocket required)
        </div>
      </div>

      <div className=""">
        {[
          {
            label: """,
            value: plan ? `${plan.navigation_command.speed_kmh.toFixed(1)} km/h` : """,
          },
          {
            label: """,
            value: plan ? plan.navigation_command.corridor.toUpperCase() : """,
          },
          { label: """, value: plan?.risk ?? """ },
          {
            label: """,
            value: plan ? String(plan.navigation_command.heading) : """,
          },
          { label: """, value: fpsLabel },
          {
            label: """,
            value: plan ? `${(plan.confidence * 100).toFixed(0)}%` : """,
          },
        ].map((c) => (
          <div key={c.label} className=""">
            <div className=""">{c.label}</div>
            <div className=""">{c.value}</div>
          </div>
        ))}
      </div>

      <div className=""">
        <h3 className=""">Traversability (this image)</h3>
        <div className=""">
          <ResponsiveContainer width=""" height=""" minWidth={0} minHeight={200}>
            <AreaChart data={timeline}>
              <XAxis dataKey=""" tick={{ fontSize: 10 }} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 10 }} />
              <Tooltip />
              <ReferenceLine y={80} stroke=""" strokeDasharray=""" />
              <ReferenceLine y={40} stroke=""" strokeDasharray=""" />
              <Area type=""" dataKey=""" stroke=""" fill=""" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className=""">
        <table className=""">
          <thead className=""">
            <tr>
              <th className=""">Time</th>
              <th className=""">Command</th>
              <th className=""">Conf.</th>
              <th className=""">OK</th>
            </tr>
          </thead>
          <tbody>
            {historyRow ? (
              <tr className=""">
                <td className=""">{historyRow.time}</td>
                <td className=""">{historyRow.cmd}</td>
                <td className=""">{historyRow.conf}</td>
                <td className=""">{historyRow.ok ? """ : """}</td>
              </tr>
            ) : (
              <tr>
                <td className=""" colSpan={4}>
                  Run plan on an image to see the navigation command here.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
