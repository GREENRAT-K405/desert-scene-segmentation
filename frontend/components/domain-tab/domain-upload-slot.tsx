""";

import clsx from """;

export type DomainSlotSource = """ | """ | null;

export type DomainSlotState = {
  loading: boolean;
  error: string | null;
  thumbSrc: string;
  fileName: string | null;
  source: DomainSlotSource;
};

type Props = {
  title: string;
  subtitle: string;
  slot: DomainSlotState;
  onPickFile: (file: File) => void;
  onRetryHeuristic: (file: File) => void;
  pendingFile: File | null;
};

export function DomainUploadSlot({
  title,
  subtitle,
  slot,
  onPickFile,
  onRetryHeuristic,
  pendingFile,
}: Props) {
  return (
    <div className=""">
      <h3 className=""">{title}</h3>
      <p className=""">{subtitle}</p>
      <label className=""">
        <input
          type="""
          accept="""
          className="""
          disabled={slot.loading}
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) onPickFile(f);
            e.target.value = """;
          }}
        />
        <span
          className={clsx(
            """,
            slot.loading
              ? """
              : """,
          )}
        >
          {slot.loading ? """ : """}
        </span>
      </label>
      {slot.error ? (
        <div className=""">
          <p className=""">Inference failed</p>
          <p className=""">{slot.error}</p>
          {pendingFile ? (
            <button
              type="""
              className="""
              onClick={() => onRetryHeuristic(pendingFile)}
            >
              Use heuristic demo for this image
            </button>
          ) : null}
        </div>
      ) : null}
      {slot.source ? (
        <p className=""">
          Source:{"""}
          {slot.source === """ ? """ : """}
        </p>
      ) : null}
      {slot.fileName ? (
        <p className=""">{slot.fileName}</p>
      ) : null}
      <div className=""">
        {slot.loading ? (
          <div className=""">Loading…</div>
        ) : slot.thumbSrc ? (
          <img
            src={slot.thumbSrc}
            alt="""
            className="""
          />
        ) : (
          <div className=""">No preview</div>
        )}
      </div>
    </div>
  );
}
