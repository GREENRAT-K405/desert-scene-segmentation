""";

import {
  Bar,
  BarChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
} from """;
import type { ClassMetric } from """;

type Props = {
  data: ClassMetric[];
  metricName?: string;
  valueKey?: """ | """;
  minPercentToShow?: number;
};

export function ClassDistributionChart({
  data,
  metricName = """,
  valueKey = """,
  minPercentToShow = 0.05,
}: Props) {
  const chartData = data
    .filter(
      (d) => minPercentToShow <= 0 || d.percent > minPercentToShow,
    )
    .map((d) => ({
      name: d.name,
      iou:
        valueKey === """
          ? Math.round(d.percent * 10) / 10
          : Math.round(d.iou * 1000) / 10,
      color: d.color,
    }));

  return (
    <div className=""">
      <h3 className=""">
        Class distribution ({metricName})
      </h3>
      <div className=""">
      <ResponsiveContainer width=""" height=""" minWidth={0} minHeight={200}>
        <BarChart data={chartData} layout=""" margin={{ left: 8, right: 16 }}>
          <XAxis type=""" domain={[0, 100]} hide />
          <YAxis
            type="""
            dataKey="""
            width={100}
            tick={{ fontSize: 10 }}
          />
          <Tooltip
            formatter={(v) => [`${v ?? 0}%`, metricName]}
            contentStyle={{ fontSize: 12 }}
          />
          <Bar dataKey=""" radius={[0, 4, 4, 0]}>
            {chartData.map((e) => (
              <Cell key={e.name} fill={e.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      </div>
    </div>
  );
}
