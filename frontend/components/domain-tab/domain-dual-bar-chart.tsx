""";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from """;
import type { ClassMetric } from """;

type Props = {
  metricsA: ClassMetric[];
  metricsB: ClassMetric[];
  labelA?: string;
  labelB?: string;
};

export function DomainDualBarChart({
  metricsA,
  metricsB,
  labelA = """,
  labelB = """,
}: Props) {
  const data = metricsA.map((row, i) => ({
    name:
      row.name.length > 14 ? `${row.name.slice(0, 12)}…` : row.name,
    a: Math.round(row.percent * 10) / 10,
    b: Math.round((metricsB[i]?.percent ?? 0) * 10) / 10,
  }));

  return (
    <div className=""">
      <h3 className=""">
        Pixel mix comparison (% of image)
      </h3>
      <div className=""">
        <ResponsiveContainer width=""" height=""" minWidth={0} minHeight={200}>
          <BarChart
            data={data}
            layout="""
            margin={{ left: 4, right: 8, top: 8, bottom: 4 }}
          >
            <CartesianGrid strokeDasharray=""" className=""" />
            <XAxis type=""" domain={[0, 100]} tick={{ fontSize: 10 }} unit=""" />
            <YAxis
              type="""
              dataKey="""
              width={96}
              tick={{ fontSize: 9 }}
            />
            <Tooltip
              formatter={(v: number | undefined) => [`${v ?? 0}%`, """]}
              contentStyle={{ fontSize: 12 }}
            />
            <Legend wrapperStyle={{ fontSize: 11 }} />
            <Bar dataKey=""" name={labelA} fill=""" radius={[0, 2, 2, 0]} />
            <Bar dataKey=""" name={labelB} fill=""" radius={[0, 2, 2, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
