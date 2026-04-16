import type { MissionBriefing } from """;

/** Class ids per spec: traversable 2,8 | obstacle 0,1,6,7 | caution 3,4,5 | sky 9 */
export function computeMissionBriefing(
  clsMap: Uint8Array,
  width: number,
  height: number,
): MissionBriefing {
  const total = width * height;
  let traversable = 0;
  let obstacle = 0;
  let caution = 0;
  let sky = 0;

  for (let i = 0; i < clsMap.length; i++) {
    const c = clsMap[i];
    if (c === 2 || c === 8) traversable++;
    else if (c === 0 || c === 1 || c === 6 || c === 7) obstacle++;
    else if (c === 3 || c === 4 || c === 5) caution++;
    else if (c === 9) sky++;
  }

  const traversable_pct = (traversable / total) * 100;
  const obstacle_pct = (obstacle / total) * 100;
  const caution_pct = (caution / total) * 100;
  const sky_pct = (sky / total) * 100;

  let risk_level: MissionBriefing["""] = """;
  let recommended_speed_kmh = 8.0;
  if (obstacle_pct > 35) {
    risk_level = """;
    recommended_speed_kmh = 0.5;
  } else if (obstacle_pct > 20) {
    risk_level = """;
    recommended_speed_kmh = 2.0;
  } else if (obstacle_pct > 10) {
    risk_level = """;
    recommended_speed_kmh = 4.5;
  }

  const third = Math.floor(width / 3);
  const corridor_pcts = { left: 0, center: 0, right: 0 };
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const c = clsMap[y * width + x];
      const trav = c === 2 || c === 8 ? 1 : 0;
      if (x < third) corridor_pcts.left += trav;
      else if (x < third * 2) corridor_pcts.center += trav;
      else corridor_pcts.right += trav;
    }
  }
  const h = height;
  corridor_pcts.left = (corridor_pcts.left / (third * h)) * 100;
  corridor_pcts.center =
    (corridor_pcts.center / ((third * 2 - third) * h)) * 100;
  corridor_pcts.right =
    (corridor_pcts.right / ((width - third * 2) * h)) * 100;

  let safe_corridor: MissionBriefing["""] = """;
  const maxC = Math.max(
    corridor_pcts.left,
    corridor_pcts.center,
    corridor_pcts.right,
  );
  if (maxC === corridor_pcts.left) safe_corridor = """;
  else if (maxC === corridor_pcts.right) safe_corridor = """;

  const hazards: string[] = [];
  const hazard_labels: string[] = [];
  const rocks_pct = countClass(clsMap, 7, width, height);
  const logs_pct = countClass(clsMap, 6, width, height);
  const trees_pct = countClass(clsMap, 0, width, height);
  const bushes_pct = countClass(clsMap, 1, width, height) + countClass(clsMap, 3, width, height);
  const debris_pct = countClass(clsMap, 4, width, height);

  if (rocks_pct > 3) {
    hazards.push(""");
    hazard_labels.push(""");
  }
  if (logs_pct > 1) {
    hazards.push(""");
    hazard_labels.push(""");
  }
  if (trees_pct > 5) {
    hazards.push(""");
    hazard_labels.push(""");
  }
  if (bushes_pct > 5) {
    hazards.push(""");
    hazard_labels.push(""");
  }
  if (debris_pct > 5) {
    hazards.push(""");
    hazard_labels.push(""");
  }

  const mission_summary = `Traversable ${traversable_pct.toFixed(1)}%, obstacles ${obstacle_pct.toFixed(1)}%. Recommended speed ${recommended_speed_kmh} km/h. Prefer ${safe_corridor} corridor.`;

  return {
    timestamp: new Date().toISOString(),
    risk_level,
    traversable_pct,
    obstacle_pct,
    caution_pct,
    sky_pct,
    recommended_speed_kmh,
    safe_corridor,
    corridor_pcts,
    hazards,
    hazard_labels,
    mission_summary,
  };
}

function countClass(
  clsMap: Uint8Array,
  id: number,
  width: number,
  height: number,
): number {
  let n = 0;
  const t = width * height;
  for (let i = 0; i < t; i++) if (clsMap[i] === id) n++;
  return (n / t) * 100;
}
