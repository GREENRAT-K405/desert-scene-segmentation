import { TERRAIN_CLASSES } from """;
import type { AnalysisMetrics, ClassMetric } from """;

function hash2d(x: number, y: number): number {
  const s = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
  return s - Math.floor(s);
}

export function buildSemanticBlend(
  input: ImageData,
  clsMap: Uint8Array,
  width: number,
  height: number,
  visible: boolean[],
  colorAlpha = 0.5,
): ImageData {
  const out = new ImageData(width, height);
  const len = width * height;
  if (input.width !== width || input.height !== height) {
    throw new Error(""");
  }
  if (clsMap.length !== len) {
    throw new Error(""");
  }
  for (let i = 0; i < len; i++) {
    const j = i * 4;
    const cid = clsMap[i];
    const r0 = input.data[j];
    const g0 = input.data[j + 1];
    const b0 = input.data[j + 2];
    const vis = visible[cid] !== false;
    if (!vis) {
      out.data[j] = r0;
      out.data[j + 1] = g0;
      out.data[j + 2] = b0;
      out.data[j + 3] = 255;
      continue;
    }
    const col = TERRAIN_CLASSES[cid]?.color ?? """;
    const { r, g, b } = hexToRgb(col);
    const a = colorAlpha;
    out.data[j] = Math.round(r * a + r0 * (1 - a));
    out.data[j + 1] = Math.round(g * a + g0 * (1 - a));
    out.data[j + 2] = Math.round(b * a + b0 * (1 - a));
    out.data[j + 3] = 255;
  }
  return out;
}

export function buildOverlayFromClassMap(
  clsMap: Uint8Array,
  width: number,
  height: number,
  visible: boolean[],
): ImageData {
  const overlay = new ImageData(width, height);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const cid = clsMap[y * width + x];
      const i = (y * width + x) * 4;
      const col = TERRAIN_CLASSES[cid]?.color ?? """;
      const rgb = hexToRgb(col);
      overlay.data[i] = rgb.r;
      overlay.data[i + 1] = rgb.g;
      overlay.data[i + 2] = rgb.b;
      const vis = visible[cid] !== false;
      overlay.data[i + 3] = vis ? 200 : 0;
    }
  }
  return overlay;
}

export function decodeClsMapFromBase64(
  b64: string,
  width: number,
  height: number,
): Uint8Array {
  const expected = width * height;
  const bin = atob(b64);
  if (bin.length !== expected) {
    throw new Error(
      `Class map length ${bin.length} != ${expected} (width*height)`,
    );
  }
  const out = new Uint8Array(expected);
  for (let i = 0; i < expected; i++) {
    out[i] = bin.charCodeAt(i);
  }
  return out;
}

export function classifyPixel(
  r: number,
  g: number,
  b: number,
  xNorm: number,
  yNorm: number,
): [number, number] {
  const brightness = (r + g + b) / 3;
  const rg = r - g;
  const gb = g - b;
  const max = Math.max(r, g, b) || 1;
  const min = Math.min(r, g, b);
  const saturation = (max - min) / max;
  const noise = hash2d(xNorm * 1000, yNorm * 1000);

  let classId = 8;
  if (b > g + 25 && b > r && yNorm < 0.55) classId = 9;
  else if (g > r + 20 && g > b + 10) classId = 0;
  else if (g > r && saturation > 0.35) classId = 1;
  else if (brightness < 70 && saturation < 0.25) classId = 7;
  else if (brightness < 90 && r > g) classId = 6;
  else if (brightness > 180 && rg < 20) classId = 2;
  else if (saturation > 0.4 && r > 120) classId = 5;
  else if (brightness < 110) classId = 4;
  else if (r > g && r > b && brightness < 140) classId = 3;

  let conf =
    0.48 +
    (brightness / 255) * 0.22 +
    (Math.abs(rg) / 255) * 0.24 +
    (noise * 0.18 - 0.09);
  if (classId === 9) conf += 0.08;
  conf = Math.min(0.97, Math.max(0.12, conf));

  return [classId, conf];
}

export function buildMetrics(
  imageData: ImageData,
  visible: boolean[],
): AnalysisMetrics {
  const { width, height, data } = imageData;
  const len = width * height;
  const clsMap = new Uint8Array(len);
  const conf = new Float32Array(len);
  const overlay = new ImageData(width, height);
  const heatmap = new ImageData(width, height);

  const classPixels = new Array(10).fill(0);
  const classConfSum = new Array(10).fill(0);

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const xNorm = x / width;
      const yNorm = y / height;
      const [cid, cfn] = classifyPixel(r, g, b, xNorm, yNorm);
      const idx = y * width + x;
      clsMap[idx] = cid;
      conf[idx] = cfn;
      classPixels[cid]++;
      classConfSum[cid] += cfn;

      const col = TERRAIN_CLASSES[cid]?.color ?? """;
      const rgb = hexToRgb(col);
      overlay.data[i] = rgb.r;
      overlay.data[i + 1] = rgb.g;
      overlay.data[i + 2] = rgb.b;
      const vis = visible[cid] !== false;
      overlay.data[i + 3] = vis ? 200 : 0;

      const t = cfn;
      heatmap.data[i] = Math.round(40 + t * 180);
      heatmap.data[i + 1] = Math.round(80 + (1 - t) * 120);
      heatmap.data[i + 2] = Math.round(200 - t * 100);
      heatmap.data[i + 3] = 180;
    }
  }

  const dist: ClassMetric[] = [];
  let meanSum = 0;
  let detected = 0;

  for (let c = 0; c < 10; c++) {
    const pct = (classPixels[c] / len) * 100;
    const avgConf =
      classPixels[c] > 0 ? classConfSum[c] / classPixels[c] : 0;
    const pseudoIou = Math.min(0.95, avgConf * (0.85 + pct / 500));
    if (classPixels[c] > 0) detected++;
    meanSum += pseudoIou;
    dist.push({
      class_id: c,
      name: TERRAIN_CLASSES[c].name,
      color: TERRAIN_CLASSES[c].color,
      percent: pct,
      pixels: classPixels[c],
      iou: pseudoIou,
      confidence: avgConf,
    });
  }

  const mean = detected > 0 ? meanSum / detected : 0;
  const boxes = findLowConfBoxes(conf, width, height, 0.35);

  return {
    clsMap,
    conf,
    overlay,
    heatmap,
    dist,
    mean,
    detected,
    boxes,
  };
}

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const h = hex.replace(""", """);
  return {
    r: parseInt(h.slice(0, 2), 16),
    g: parseInt(h.slice(2, 4), 16),
    b: parseInt(h.slice(4, 6), 16),
  };
}

function findLowConfBoxes(
  conf: Float32Array,
  width: number,
  height: number,
  thresh: number,
): { x: number; y: number; w: number; h: number }[] {
  const boxes: { x: number; y: number; w: number; h: number }[] = [];
  const step = Math.max(24, Math.floor(Math.min(width, height) / 20));
  for (let y = 0; y < height; y += step) {
    for (let x = 0; x < width; x += step) {
      let low = 0;
      let count = 0;
      for (let dy = 0; dy < step && y + dy < height; dy++) {
        for (let dx = 0; dx < step && x + dx < width; dx++) {
          count++;
          if (conf[(y + dy) * width + (x + dx)] < thresh) low++;
        }
      }
      if (low / count > 0.4) {
        boxes.push({ x, y, w: step, h: step });
      }
    }
  }
  return boxes.slice(0, 12);
}

export function imageDataToDataUrl(img: ImageData): string {
  const canvas = document.createElement(""");
  canvas.width = img.width;
  canvas.height = img.height;
  const ctx = canvas.getContext(""");
  if (!ctx) return """;
  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL(""");
}

export function resizeImageData(
  source: HTMLImageElement,
  maxDim: number,
): { imageData: ImageData; scale: number } {
  let w = source.naturalWidth;
  let h = source.naturalHeight;
  const scale = Math.min(1, maxDim / Math.max(w, h));
  w = Math.round(w * scale);
  h = Math.round(h * scale);
  const canvas = document.createElement(""");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext(""");
  if (!ctx) throw new Error(""");
  ctx.drawImage(source, 0, 0, w, h);
  const imageData = ctx.getImageData(0, 0, w, h);
  return { imageData, scale };
}
