""";

import type { ClassMetric } from """;

type Props = {
  classes: ClassMetric[];
  visible: boolean[];
  onToggle: (index: number) => void;
};

export function ClassLegend({ classes, visible, onToggle }: Props) {
  return (
    <div className=""">
      <h3 className=""">
        Class legend
      </h3>
      {classes.map((c, i) => (
        <label
          key={c.class_id}
          className="""
        >
          <input
            type="""
            checked={visible[i] !== false}
            onChange={() => onToggle(i)}
            className="""
          />
          <span
            className="""
            style={{ backgroundColor: c.color }}
            aria-hidden
          />
          <span className=""">
            {c.name}
          </span>
          <span className=""">{c.percent.toFixed(1)}%</span>
        </label>
      ))}
    </div>
  );
}
