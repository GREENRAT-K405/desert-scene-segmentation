from __future__ import annotations

import base64
from typing import Any

import numpy as np

TRAV_IDS = frozenset({2, 3, 4, 5, 8})


def _corridor_index_from_scores(scores: list[float]) -> int:
    if not scores:
        return 1
    best = max(scores)
    eps = 1e-6
    tied = [i for i, s in enumerate(scores) if s >= best - eps]
    if len(tied) == 1:
        return tied[0]
    for prefer in (1, 0, 2):
        if prefer in tied:
            return prefer
    return tied[0]


def navigation_from_pred(pred: np.ndarray, mean_conf: float) -> dict[str, Any]:
    h, w = pred.shape
    trav = np.isin(pred, list(TRAV_IDS))
    traversable_pct = float(100.0 * trav.mean()) if trav.size else 0.0

    row0 = h // 2
    roi = trav[row0:h, :]
    w1 = max(1, w // 3)
    w2 = max(1, 2 * w // 3)
    bands = [
        roi[:, :w1],
        roi[:, w1:w2],
        roi[:, w2:],
    ]
    scores = [float(b.mean()) if b.size else 0.0 for b in bands]
    ci = _corridor_index_from_scores(scores)
    corridor = ("left", "center", "right")[ci]

    if scores[ci] < 0.08:
        heading = "SCAN_SLOW"
    elif ci == 1 and scores[1] >= max(scores[0], scores[2]):
        heading = "CENTER_AHEAD"
    elif ci == 0:
        heading = "VEER_LEFT"
    else:
        heading = "VEER_RIGHT"

    speed = 0.5 + min(
        7.5,
        (traversable_pct / 100.0) * 9.0 * max(0.15, min(1.0, mean_conf)),
    )

    if traversable_pct < 25:
        risk = "HIGH"
    elif traversable_pct < 55:
        risk = "MEDIUM"
    else:
        risk = "LOW"

    return {
        "traversable_pct": round(traversable_pct, 2),
        "corridor": corridor,
        "heading": heading,
        "risk": risk,
        "speed_kmh": round(speed, 2),
    }


def path_points_from_pred(pred: np.ndarray, num_segments: int = 12) -> list[dict[str, float]]:
    h, w = pred.shape
    trav = np.isin(pred, list(TRAV_IDS))
    band = trav[h // 2 : h, :]
    if band.any():
        ys, xs = np.where(band)
        cx = float(xs.mean() + 0) / float(w)
        cy = float(ys.mean() + h // 2 + 0) / float(h)
    else:
        cx, cy = 0.5, 0.5

    cx = float(np.clip(cx, 0.08, 0.92))
    cy = float(np.clip(cy, 0.12, 0.88))

    x0, y0 = 0.5, 1.0
    pts: list[dict[str, float]] = []
    for i in range(num_segments + 1):
        t = i / num_segments
        x = x0 + (cx - x0) * t
        y = y0 + (cy - y0) * t
        pts.append({"x": round(x, 4), "y": round(y, 4)})
    return pts


def build_rover_payload(
    infer_out: dict[str, Any],
    source_name: str,
) -> dict[str, Any]:
    if not infer_out.get("ok"):
        return infer_out

    raw = base64.b64decode(infer_out["cls_map_b64"])
    h = int(infer_out["height"])
    w = int(infer_out["width"])
    pred = np.frombuffer(raw, dtype=np.uint8).reshape(h, w)
    mean_conf = float(infer_out["mean_confidence"])

    nav = navigation_from_pred(pred, mean_conf)
    path_points = path_points_from_pred(pred)

    blend = infer_out.get("blend_png_base64") or infer_out.get("overlay_png_base64")

    return {
        "ok": True,
        "segmentation_mask": blend,
        "width": w,
        "height": h,
        "path_points": path_points,
        "traversable_pct": nav["traversable_pct"],
        "navigation_command": {
            "speed_kmh": nav["speed_kmh"],
            "heading": nav["heading"],
            "corridor": nav["corridor"],
        },
        "confidence": mean_conf,
        "risk": nav["risk"],
        "inference_ms": infer_out.get("inference_ms"),
        "source_image": source_name,
        "frame_index": 1,
        "total_images": 1,
    }
