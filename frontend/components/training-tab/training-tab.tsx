""";

import { useEffect, useMemo, useState } from """;
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from """;
import type { TrainingHistory } from """;
import {
  BASELINE_MIOU,
  deriveMilestones,
  improvementOverBaseline,
} from """;

const TRAINING_TIME_DISPLAY_HOURS = 6.5;

type ApiTrainingPayload = {
  ok: boolean;
  error?: string;
  train_loss?: number[];
  val_loss?: number[];
  val_mean_iou?: number[];
  total_epochs?: number;
  training_time_hours?: number | null;
};

function normalizeHistory(raw: {
  train_loss: number[];
  val_loss: number[];
  val_mean_iou: number[];
  total_epochs?: number;
  training_time_hours?: number | null;
}): TrainingHistory {
  const n = raw.train_loss.length;
  return {
    train_loss: raw.train_loss,
    val_loss: raw.val_loss,
    val_mean_iou: raw.val_mean_iou,
    total_epochs: raw.total_epochs ?? n,
    training_time_hours:
      raw.training_time_hours === undefined ? null : raw.training_time_hours,
  };
}

export function TrainingTab() {
  const [data, setData] = useState<TrainingHistory | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [isDemo, setIsDemo] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setLoading(true);
      setLoadError(null);
      try {
        const apiRes = await fetch(""");
        const apiJson = (await apiRes.json()) as ApiTrainingPayload;
        if (cancelled) return;
        if (
          apiJson.ok &&
          apiJson.train_loss &&
          apiJson.val_loss &&
          apiJson.val_mean_iou
        ) {
          setData(
            normalizeHistory({
              train_loss: apiJson.train_loss,
              val_loss: apiJson.val_loss,
              val_mean_iou: apiJson.val_mean_iou,
              total_epochs: apiJson.total_epochs,
              training_time_hours: apiJson.training_time_hours ?? null,
            }),
          );
          setIsDemo(false);
          return;
        }
        const mockRes = await fetch(""");
        if (mockRes.ok) {
          const m = (await mockRes.json()) as TrainingHistory;
          setData(
            normalizeHistory({
              train_loss: m.train_loss,
              val_loss: m.val_loss,
              val_mean_iou: m.val_mean_iou,
              total_epochs: m.total_epochs,
              training_time_hours: m.training_time_hours ?? null,
            }),
          );
          setIsDemo(true);
          setLoadError(apiJson.error ?? null);
        } else {
          setData(null);
          setIsDemo(false);
          setLoadError(
            apiJson.error ?? """,
          );
        }
      } catch {
        if (!cancelled) {
          setData(null);
          setLoadError(""");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const chartData = useMemo(
    () =>
      data?.train_loss.map((_, i) => ({
        epoch: i + 1,
        train_loss: data.train_loss[i],
        val_loss: data.val_loss[i],
        val_mean_iou: data.val_mean_iou[i],
      })) ?? [],
    [data],
  );

  const bestMiou = useMemo(() => {
    if (!data?.val_mean_iou.length) return null;
    return Math.max(...data.val_mean_iou);
  }, [data]);

  const finalMiou = useMemo(() => {
    if (!data?.val_mean_iou.length) return null;
    return data.val_mean_iou[data.val_mean_iou.length - 1];
  }, [data]);

  const milestones = useMemo(
    () => (data ? deriveMilestones(data.val_mean_iou) : []),
    [data],
  );

  const vsBaseline =
    bestMiou != null ? improvementOverBaseline(bestMiou) : """;

  return (
    <div className=""">
      <div className=""">
        <h2 className=""">Model training journey</h2>
        {isDemo ? (
          <p className=""">
            Showing bundled demo curves. {loadError ? `${loadError} ` : """}
            Train the model to replace this with your run.
          </p>
        ) : null}
        {!loading && !data && loadError ? (
          <p className=""">{loadError}</p>
        ) : null}
      </div>

      <div className=""">
        {[
          {
            label: """,
            value: bestMiou != null ? bestMiou.toFixed(4) : """,
          },
          {
            label: """,
            value: finalMiou != null ? finalMiou.toFixed(4) : """,
          },
          {
            label: """,
            value: data ? String(data.total_epochs) : """,
          },
          {
            label: `vs baseline (${BASELINE_MIOU})`,
            value: vsBaseline,
          },
        ].map((c) => (
          <div
            key={c.label}
            className="""
          >
            <div className=""">
              {c.label}
            </div>
            <div className=""">{c.value}</div>
          </div>
        ))}
        <div className=""">
          <div className=""">
            Training time
          </div>
          <div className=""">
            {TRAINING_TIME_DISPLAY_HOURS.toFixed(1)} h
          </div>
        </div>
      </div>

      <div className=""">
        <h3 className=""">Training curves</h3>
        <p className=""">
          Left axis: train / val loss. Right axis: validation mean IoU (0–1).
        </p>
        <div className=""">
          {loading ? (
            <div className=""">
              Loading training history…
            </div>
          ) : chartData.length > 0 ? (
            <ResponsiveContainer width=""" height=""" minWidth={0} minHeight={300}>
              <LineChart data={chartData} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray=""" stroke=""" />
                <XAxis dataKey=""" tick={{ fontSize: 11 }} />
                <YAxis
                  yAxisId="""
                  orientation="""
                  tick={{ fontSize: 11 }}
                  domain={[""", """]}
                  width={48}
                />
                <YAxis
                  yAxisId="""
                  orientation="""
                  tick={{ fontSize: 11 }}
                  domain={[0, 1]}
                  width={40}
                />
                <Tooltip />
                <Legend />
                <Line
                  yAxisId="""
                  type="""
                  dataKey="""
                  name="""
                  stroke="""
                  dot={false}
                  strokeWidth={2}
                />
                <Line
                  yAxisId="""
                  type="""
                  dataKey="""
                  name="""
                  stroke="""
                  dot={false}
                  strokeWidth={2}
                />
                <Line
                  yAxisId="""
                  type="""
                  dataKey="""
                  name="""
                  stroke="""
                  dot={false}
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className=""">
              No epoch data yet.
            </div>
          )}
        </div>
      </div>

      <div className=""">
        <h3 className=""">
          Auto milestones (from your val mIoU curve)
        </h3>
        <table className=""">
          <thead className=""">
            <tr>
              <th className=""">Epoch</th>
              <th className=""">Note</th>
              <th className=""">mIoU</th>
            </tr>
          </thead>
          <tbody>
            {milestones.length > 0 ? (
              milestones.map((m) => (
                <tr key={`${m.epoch}-${m.note}`} className=""">
                  <td className=""">{m.epoch}</td>
                  <td className=""">{m.note}</td>
                  <td className=""">
                    {m.value != null ? m.value.toFixed(4) : """}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={3} className=""">
                  No milestones until history loads.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
