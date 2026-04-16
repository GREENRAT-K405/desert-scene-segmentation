from __future__ import annotations

import base64
import json
import sys
import time
from pathlib import Path

import cv2
import numpy as np
import torch
from scipy.ndimage import uniform_filter

from enfinity_core.core import config
from enfinity_core.core.dataset import get_val_test_transforms
from enfinity_core.core.model import forward_logits, load_model
from enfinity_core.evaluation.test import colorize_mask, predict_with_tta
from enfinity_core.training.train import get_device, set_seed

CLASS_HEX = [
    "#047857",
    "#34D399",
    "#EAB308",
    "#84CC16",
    "#F97316",
    "#EC4899",
    "#D97706",
    "#6366F1",
    "#14B8A6",
    "#0EA5E9",
]


def _png_b64_bgr(arr_bgr: np.ndarray) -> str:
    ok, buf = cv2.imencode(".png", arr_bgr)
    if not ok:
        raise RuntimeError("png encode failed")
    return base64.b64encode(buf.tobytes()).decode("ascii")


def _denorm_chw_to_rgb_uint8(chw: torch.Tensor) -> np.ndarray:
    mean = torch.tensor([0.485, 0.456, 0.406], dtype=chw.dtype).view(3, 1, 1)
    std = torch.tensor([0.229, 0.224, 0.225], dtype=chw.dtype).view(3, 1, 1)
    rgb = (chw * std + mean).clamp(0.0, 1.0) * 255.0
    return rgb.numpy().astype(np.uint8).transpose(1, 2, 0)


def _smooth_class_map(pred: np.ndarray, k: int = 5) -> np.ndarray:
    c = config.NUM_CLASSES
    h, w = pred.shape
    oh = np.zeros((c, h, w), dtype=np.float32)
    for i in range(c):
        oh[i] = (pred == i).astype(np.float32)
    sm = uniform_filter(oh, size=(1, k, k), mode="nearest")
    return sm.argmax(axis=0).astype(np.uint8)


def _heatmap_bgr(max_prob: np.ndarray) -> np.ndarray:
    t = np.clip(max_prob.astype(np.float32), 0.0, 1.0)
    r = (40.0 + t * 180.0).astype(np.uint8)
    g = (80.0 + (1.0 - t) * 120.0).astype(np.uint8)
    b = (200.0 - t * 100.0).astype(np.uint8)
    rgb = np.stack([r, g, b], axis=-1)
    return cv2.cvtColor(rgb, cv2.COLOR_RGB2BGR)


def run(path: Path) -> dict[str, object]:
    if not path.is_file():
        return {"ok": False, "error": f"Not a file: {path}"}

    if not config.BEST_MODEL_PATH.exists():
        return {
            "ok": False,
            "error": f"Checkpoint missing: {config.BEST_MODEL_PATH}. Run train.py first.",
        }

    device = get_device()
    image_size = (
        config.CPU_QUICK_IMAGE_SIZE
        if device.type == "cpu" and config.CPU_QUICK_MODE
        else config.IMAGE_SIZE
    )

    bgr = cv2.imread(str(path), cv2.IMREAD_COLOR)
    if bgr is None:
        return {"ok": False, "error": f"Could not read image: {path}"}
    rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)

    transform = get_val_test_transforms(image_size)
    tensor = transform(image=rgb)["image"].unsqueeze(0)
    inp_rgb_u8 = _denorm_chw_to_rgb_uint8(tensor[0])
    inp_bgr_u8 = cv2.cvtColor(inp_rgb_u8, cv2.COLOR_RGB2BGR)

    model = load_model(
        num_classes=config.NUM_CLASSES,
        pretrained=False,
        backend=config.MODEL_BACKEND,
        model_name=config.HF_MODEL_NAME,
    )
    ck = torch.load(config.BEST_MODEL_PATH, map_location=device, weights_only=True)
    backend_ck = ck.get("model_backend")
    if backend_ck is not None and backend_ck != config.MODEL_BACKEND:
        return {
            "ok": False,
            "error": (
                f"Checkpoint backend '{backend_ck}' != MODEL_BACKEND '{config.MODEL_BACKEND}'."
            ),
        }
    model.load_state_dict(ck["model_state_dict"])
    model.to(device)
    model.eval()

    images = tensor.to(device, non_blocking=True)
    t0 = time.perf_counter()
    with torch.no_grad():
        probs = predict_with_tta(model=model, images=images)
    if device.type == "cuda":
        torch.cuda.synchronize()
    inference_ms = (time.perf_counter() - t0) * 1000.0

    probs_np = probs[0].cpu().numpy()
    pred = probs_np.argmax(axis=0).astype(np.uint8)
    pred = _smooth_class_map(pred, k=5)
    h, w = pred.shape
    yi, xi = np.indices((h, w))
    max_prob = probs_np[pred, yi, xi].astype(np.float32)

    colorized = colorize_mask(pred, config.CLASS_COLORS)
    overlay_bgr = cv2.cvtColor(colorized, cv2.COLOR_RGB2BGR)
    blend_a = 0.52
    blend_rgb = (
        blend_a * colorized.astype(np.float32)
        + (1.0 - blend_a) * inp_rgb_u8.astype(np.float32)
    ).clip(0.0, 255.0).astype(np.uint8)
    blend_bgr = cv2.cvtColor(blend_rgb, cv2.COLOR_RGB2BGR)
    heat_bgr = _heatmap_bgr(max_prob)

    total = int(h * w)
    dist: list[dict[str, object]] = []
    detected = 0
    for c in range(config.NUM_CLASSES):
        mask_c = pred == c
        px = int(mask_c.sum())
        pct = (px / total) * 100.0 if total else 0.0
        if px > 0:
            detected += 1
            avg_conf = float(max_prob[mask_c].mean())
        else:
            avg_conf = 0.0
        dist.append(
            {
                "class_id": c,
                "name": config.CLASS_NAMES[c],
                "color": CLASS_HEX[c],
                "percent": round(pct, 4),
                "pixels": px,
                "iou": round(avg_conf * 100.0, 4),
                "confidence": round(avg_conf, 6),
            }
        )

    mean_confidence = float(max_prob.mean())
    cls_map_b64 = base64.b64encode(pred.tobytes()).decode("ascii")

    return {
        "ok": True,
        "width": w,
        "height": h,
        "inference_ms": round(inference_ms, 2),
        "input_png_base64": _png_b64_bgr(inp_bgr_u8),
        "blend_png_base64": _png_b64_bgr(blend_bgr),
        "overlay_png_base64": _png_b64_bgr(overlay_bgr),
        "heatmap_png_base64": _png_b64_bgr(heat_bgr),
        "cls_map_b64": cls_map_b64,
        "distribution": dist,
        "mean_confidence": round(mean_confidence, 6),
        "detected": detected,
        "analysis_mode": "model",
        "model_backend": config.MODEL_BACKEND,
    }


def main() -> None:
    set_seed(config.SEED)
    if len(sys.argv) < 2:
        print(json.dumps({"ok": False, "error": "usage: infer_single.py <image_path>"}))
        return
    out = run(Path(sys.argv[1]))
    print(json.dumps(out))


if __name__ == "__main__":
    main()
