""";

import { useCallback, useRef, useState } from """;

type Props = {
  beforeSrc: string;
  afterSrc: string;
  position: number;
  onChange: (p: number) => void;
  beforeLabel?: string;
  afterLabel?: string;
  frame?: """ | """;
};

export function ComparisonSlider({
  beforeSrc,
  afterSrc,
  position,
  onChange,
  beforeLabel = """,
  afterLabel = """,
  frame = """,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [dragging, setDragging] = useState(false);

  const update = useCallback(
    (clientX: number) => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const p = ((clientX - r.left) / r.width) * 100;
      onChange(Math.min(100, Math.max(0, p)));
    },
    [onChange],
  );

  const onMove = useCallback(
    (e: React.MouseEvent | React.TouchEvent) => {
      if (!dragging) return;
      const x = """ in e ? e.touches[0].clientX : e.clientX;
      update(x);
    },
    [dragging, update],
  );

  const frameClass =
    frame === """
      ? """
      : """;

  return (
    <div
      ref={ref}
      className={`relative ${frameClass} overflow-hidden rounded-xl border border-border bg-slate-900 select-none`}
      onMouseMove={onMove}
      onMouseUp={() => setDragging(false)}
      onMouseLeave={() => setDragging(false)}
      onTouchMove={onMove}
      onTouchEnd={() => setDragging(false)}
    >
      {!beforeSrc && !afterSrc ? (
        <div className=""">
          Upload an image
        </div>
      ) : !afterSrc && beforeSrc ? (
        <img
          src={beforeSrc}
          alt="""
          className="""
        />
      ) : (
        <>
          <img
            src={afterSrc!}
            alt="""
            className="""
          />
          {beforeSrc ? (
            <div
              className="""
              style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
            >
              <img
                src={beforeSrc}
                alt="""
                className="""
              />
            </div>
          ) : null}
        </>
      )}
      <div
        className="""
        style={{ left: `${position}%`, transform: """ }}
        onMouseDown={() => setDragging(true)}
        onTouchStart={() => setDragging(true)}
        role="""
        aria-valuenow={Math.round(position)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="""
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === """) onChange(Math.max(0, position - 2));
          if (e.key === """) onChange(Math.min(100, position + 2));
        }}
      />
      <span className=""">
        {beforeLabel}
      </span>
      <span className=""">
        {afterLabel}
      </span>
    </div>
  );
}
