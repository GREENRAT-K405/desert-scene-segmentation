""";

import clsx from """;
import { SERVICE_TABS } from """;
import type { ServiceTabId } from """;

type Props = {
  active: ServiceTabId;
  onChange: (id: ServiceTabId) => void;
};

export function TabNav({ active, onChange }: Props) {
  return (
    <div
      className="""
      role="""
      aria-label="""
    >
      <div className=""">
        {SERVICE_TABS.map((t) => (
          <button
            key={t.id}
            type="""
            role="""
            aria-selected={active === t.id}
            className={clsx(
              """,
              active === t.id
                ? """
                : """,
            )}
            onClick={() => onChange(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>
    </div>
  );
}
