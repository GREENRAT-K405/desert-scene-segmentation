"""Rover planning on a single image: segmentation + traversability + suggested path.

Usage (JSON on stdout, for Next.js /api/rover-plan):
    python rover_simulator.py <path_to_image>

The path polyline is derived from the predicted class map (traversable classes in the
lower half), not from random test-folder cycling.
"""

from __future__ import annotations

import json
import sys
from pathlib import Path

from enfinity_core.inference.infer_single import run
from enfinity_core.simulation.rover_navigation import build_rover_payload


def plan_image(path: Path) -> dict:
    out = run(path)
    if not out.get("ok"):
        return out
    return build_rover_payload(out, path.name)


def main() -> None:
    if len(sys.argv) < 2:
        print(
            json.dumps(
                {
                    "ok": False,
                    "error": "usage: python rover_simulator.py <image_path>",
                },
            ),
        )
        sys.exit(1)
    result = plan_image(Path(sys.argv[1]))
    print(json.dumps(result, default=str))
    if not result.get("ok"):
        sys.exit(1)


if __name__ == "__main__":
    main()
