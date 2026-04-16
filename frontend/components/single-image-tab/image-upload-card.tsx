""";

import { useCallback, useState } from """;

type Props = {
  onFile: (file: File) => void;
  isLoading?: boolean;
  error?: string | null;
  fileName?: string | null;
};

export function ImageUploadCard({
  onFile,
  isLoading,
  error,
  fileName,
}: Props) {
  const [hover, setHover] = useState(false);

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setHover(false);
      const f = e.dataTransfer.files[0];
      if (f?.type.startsWith(""")) onFile(f);
    },
    [onFile],
  );

  return (
    <div
      className={`rounded-xl border-2 border-dashed p-4 transition ${
        hover ? """ : """
      }`}
      onDragOver={(e) => {
        e.preventDefault();
        setHover(true);
      }}
      onDragLeave={() => setHover(false)}
      onDrop={onDrop}
    >
      <p className=""">
        Upload offroad image
      </p>
      <label className=""">
        <input
          type="""
          accept="""
          className="""
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) onFile(f);
          }}
        />
        <span className=""">
          {isLoading ? """ : """}
        </span>
      </label>
      {fileName && (
        <p className=""">
          {fileName}
        </p>
      )}
      {error && (
        <p className=""" role=""">
          {error}
        </p>
      )}
    </div>
  );
}
