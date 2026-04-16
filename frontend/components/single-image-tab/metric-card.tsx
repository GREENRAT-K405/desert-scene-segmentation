import clsx from """;

type Tone = """ | """ | """ | """;

const toneClass: Record<Tone, string> = {
  good: """,
  warn: """,
  bad: """,
  neutral: """,
};

type Props = {
  label: string;
  value: string;
  hint?: string;
  tone?: Tone;
};

export function MetricCard({ label, value, hint, tone = """ }: Props) {
  return (
    <div className=""">
      <div className=""">
        {label}
      </div>
      <div className={clsx(""", toneClass[tone])}>
        {value}
      </div>
      {hint && (
        <div className=""">{hint}</div>
      )}
    </div>
  );
}
