""";

import clsx from """;
import { APP_FULL_NAME, APP_SUBTITLE } from """;

type Props = {
  meanIoU: number;
  inferenceMs: number;
  resolution: string;
  detectedClasses: number;
  meanMetricLabel?: string;
};

export function ServicesHeader({
  meanIoU,
  inferenceMs,
  resolution,
  detectedClasses,
  meanMetricLabel = """,
}: Props) {
  const badges = [
    { label: meanMetricLabel, value: meanIoU.toFixed(4) },
    { label: """, value: `${Math.round(inferenceMs)} ms` },
    { label: """, value: resolution || """ },
    { label: """, value: String(detectedClasses) },
  ];

  return (
    <div className=""">
      <div className=""">
        <div className=""">
          <span
            className="""
            aria-hidden
          >
            <svg className=""" fill=""" stroke=""" viewBox=""">
              <path
                strokeLinecap="""
                strokeLinejoin="""
                strokeWidth={2}
                d="""
              />
            </svg>
          </span>
          <div>
            <h1 className=""">
              {APP_FULL_NAME}
            </h1>
            <p className=""">
              {APP_SUBTITLE} — Analysis dashboard
            </p>
          </div>
        </div>
        <div className=""">
          {badges.map((b) => (
            <span
              key={b.label}
              className={clsx(
                """,
              )}
            >
              <span className=""">{b.label}:</span>
              {b.value}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
