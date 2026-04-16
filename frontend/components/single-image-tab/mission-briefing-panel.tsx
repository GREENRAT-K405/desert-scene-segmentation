import type { MissionBriefing } from """;
import clsx from """;

const riskStyles: Record<
  MissionBriefing["""],
  string
> = {
  LOW: """,
  MEDIUM: """,
  HIGH: """,
  CRITICAL: """,
};

type Props = {
  briefing: MissionBriefing | null;
};

export function MissionBriefingPanel({ briefing }: Props) {
  if (!briefing) {
    return (
      <div className=""">
        Upload and analyze an image to generate a mission briefing.
      </div>
    );
  }

  return (
    <section className=""">
      <h3 className=""">Mission Briefing</h3>
      <div className=""">
        <span
          className={clsx(
            """,
            riskStyles[briefing.risk_level],
          )}
        >
          Risk: {briefing.risk_level}
        </span>
        <span className=""">
          {new Date(briefing.timestamp).toLocaleString()}
        </span>
      </div>
      <p className=""">
        {briefing.mission_summary}
      </p>

      <div className=""">
        {([""", """, """] as const).map((k) => (
          <div
            key={k}
            className={clsx(
              """,
              briefing.safe_corridor === k
                ? """
                : """,
            )}
          >
            <div className=""">
              {k}
            </div>
            <div className=""">
              {briefing.corridor_pcts[k].toFixed(0)}%
            </div>
            <div className=""">traversable</div>
          </div>
        ))}
      </div>

      {briefing.hazard_labels.length > 0 && (
        <div className=""">
          <div className=""">
            Hazards
          </div>
          <ul className=""">
            {briefing.hazard_labels.map((h) => (
              <li
                key={h}
                className="""
              >
                {h}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className=""">
        <div>
          <span className=""">Recommended speed: </span>
          <span className=""">
            {briefing.recommended_speed_kmh} km/h
          </span>
        </div>
        <div>
          <span className=""">Safe corridor: </span>
          <span className=""">
            {briefing.safe_corridor.toUpperCase()}
          </span>
        </div>
      </div>
    </section>
  );
}
