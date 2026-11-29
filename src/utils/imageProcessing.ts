export interface CropOptions {
  targetWidth: number;
  targetHeight: number;
  zoom: number; // >= 1
  panX: number; // -1 to 1
  panY: number; // -1 to 1
  rotationDeg: number; // 0, 90, 180, 270
  flipH: boolean;
  backgroundColor?: string;
}

export function loadImageElement(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Could not decode image. The file may be corrupted.'));
    img.src = src;
  });
}

export async function fileToDataOrObjectUrl(file: File): Promise<{ url: string; width: number; height: number }> {
  const url = URL.createObjectURL(file);
  try {
    const img = await loadImageElement(url);
    return { url, width: img.naturalWidth, height: img.naturalHeight };
  } catch (err) {
    URL.revokeObjectURL(url);
    throw err;
  }
}

function getRotatedCanvas(img: HTMLImageElement, rotationDeg: number, flipH: boolean): HTMLCanvasElement {
  const normRot = ((rotationDeg % 360) + 360) % 360;
  const swap = normRot === 90 || normRot === 270;
  const canvas = document.createElement('canvas');
  canvas.width = swap ? img.naturalHeight : img.naturalWidth;
  canvas.height = swap ? img.naturalWidth : img.naturalHeight;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context unavailable.');

  ctx.translate(canvas.width / 2, canvas.height / 2);
  ctx.rotate((normRot * Math.PI) / 180);
  if (flipH) ctx.scale(-1, 1);
  ctx.drawImage(img, -img.naturalWidth / 2, -img.naturalHeight / 2);
  return canvas;
}

export function renderCroppedCanvas(img: HTMLImageElement, opts: CropOptions): HTMLCanvasElement {
  const sourceCanvas = getRotatedCanvas(img, opts.rotationDeg, opts.flipH);
  const srcW = sourceCanvas.width;
  const srcH = sourceCanvas.height;

  const outW = Math.max(16, Math.round(opts.targetWidth));
  const outH = Math.max(16, Math.round(opts.targetHeight));

  const outCanvas = document.createElement('canvas');
  outCanvas.width = outW;
  outCanvas.height = outH;
  const ctx = outCanvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context unavailable.');

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  // Fill background (essential for JPEG & transparent PNGs)
  ctx.fillStyle = opts.backgroundColor || '#FFFFFF';
  ctx.fillRect(0, 0, outW, outH);

  // Compute cover crop box matching output aspect ratio
  const targetAspect = outW / outH;
  const srcAspect = srcW / srcH;

  let baseCropW: number;
  let baseCropH: number;

  if (srcAspect > targetAspect) {
    baseCropH = srcH;
    baseCropW = srcH * targetAspect;
  } else {
    baseCropW = srcW;
    baseCropH = srcW / targetAspect;
  }

  const zoom = Math.max(1, opts.zoom);
  const cropW = baseCropW / zoom;
  const cropH = baseCropH / zoom;

  const maxOffsetX = (srcW - cropW) / 2;
  const maxOffsetY = (srcH - cropH) / 2;

  const sx = Math.max(0, Math.min(srcW - cropW, (srcW - cropW) / 2 - opts.panX * maxOffsetX));
  const sy = Math.max(0, Math.min(srcH - cropH, (srcH - cropH) / 2 - opts.panY * maxOffsetY));

  ctx.drawImage(sourceCanvas, sx, sy, cropW, cropH, 0, 0, outW, outH);
  return outCanvas;
}

export function renderSimpleResizeCanvas(
  img: HTMLImageElement,
  targetWidth: number,
  targetHeight: number,
  backgroundColor = '#FFFFFF'
): HTMLCanvasElement {
  const outW = Math.max(16, Math.round(targetWidth));
  const outH = Math.max(16, Math.round(targetHeight));
  const canvas = document.createElement('canvas');
  canvas.width = outW;
  canvas.height = outH;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context unavailable.');
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  if (backgroundColor !== 'transparent') {
    ctx.fillStyle = backgroundColor;
    ctx.fillRect(0, 0, outW, outH);
  }
  ctx.drawImage(img, 0, 0, outW, outH);
  return canvas;
}

export function canvasToBlob(canvas: HTMLCanvasElement, mimeType: string, quality = 0.92): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error('Failed to generate image file.'));
          return;
        }
        resolve(blob);
      },
      mimeType,
      quality
    );
  });
}

export function replaceBackgroundOnCanvas(
  img: HTMLImageElement,
  options: {
    seedPoints: { xNorm: number; yNorm: number }[];
    tolerance: number; // 10 - 110
    feather: number; // 0 - 12
    replacementHex: string;
    floodFillFromBorders: boolean;
  }
): HTMLCanvasElement {
  // Limit working canvas to max 1200px for responsive browser processing
  const maxDim = 1200;
  const scale = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight));
  const w = Math.max(1, Math.round(img.naturalWidth * scale));
  const h = Math.max(1, Math.round(img.naturalHeight * scale));

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) throw new Error('Canvas 2D context unavailable.');

  ctx.drawImage(img, 0, 0, w, h);
  const imageData = ctx.getImageData(0, 0, w, h);
  const data = imageData.data;

  // Parse target replacement color
  const hex = options.replacementHex.replace('#', '');
  const repR = parseInt(hex.substring(0, 2), 16) || 255;
  const repG = parseInt(hex.substring(2, 4), 16) || 255;
  const repB = parseInt(hex.substring(4, 6), 16) || 255;

  const seeds =
    options.seedPoints.length > 0
      ? options.seedPoints.map((pt) => ({
          x: Math.max(0, Math.min(w - 1, Math.round(pt.xNorm * (w - 1)))),
          y: Math.max(0, Math.min(h - 1, Math.round(pt.yNorm * (h - 1)))),
        }))
      : [
          { x: 2, y: 2 },
          { x: w - 3, y: 2 },
        ];

  const sampleColors = seeds.map((s) => {
    const idx = (s.y * w + s.x) * 4;
    return [data[idx], data[idx + 1], data[idx + 2]];
  });

  const colorDist = (r: number, g: number, b: number) => {
    let minD = Infinity;
    for (const [sr, sg, sb] of sampleColors) {
      const dr = r - sr;
      const dg = g - sg;
      const db = b - sb;
      const d = Math.sqrt(dr * dr * 0.3 + dg * dg * 0.59 + db * db * 0.11) * 1.73;
      if (d < minD) minD = d;
    }
    return minD;
  };

  const mask = new Float32Array(w * h); // 0 = foreground, 1 = background
  const tol = options.tolerance;

  if (options.floodFillFromBorders) {
    const visited = new Uint8Array(w * h);
    const queue = new Int32Array(w * h);
    let head = 0;
    let tail = 0;

    const pushIfMatch = (x: number, y: number) => {
      const p = y * w + x;
      if (visited[p]) return;
      const idx = p * 4;
      const d = colorDist(data[idx], data[idx + 1], data[idx + 2]);
      if (d <= tol) {
        visited[p] = 1;
        mask[p] = 1;
        queue[tail++] = p;
      }
    };

    for (const s of seeds) pushIfMatch(s.x, s.y);
    for (let x = 0; x < w; x += 2) {
      pushIfMatch(x, 0);
      pushIfMatch(x, h - 1);
    }
    for (let y = 0; y < h; y += 2) {
      pushIfMatch(0, y);
      pushIfMatch(w - 1, y);
    }

    while (head < tail) {
      const p = queue[head++];
      const x = p % w;
      const y = (p - x) / w;
      if (x > 0) pushIfMatch(x - 1, y);
      if (x < w - 1) pushIfMatch(x + 1, y);
      if (y > 0) pushIfMatch(x, y - 1);
      if (y < h - 1) pushIfMatch(x, y + 1);
    }
  } else {
    for (let p = 0; p < w * h; p++) {
      const idx = p * 4;
      const d = colorDist(data[idx], data[idx + 1], data[idx + 2]);
      if (d <= tol) mask[p] = 1;
    }
  }

  // Optional 1-pass soft edge blend
  const blendMask = new Float32Array(mask);
  if (options.feather > 0) {
    const rad = Math.min(4, Math.ceil(options.feather / 3));
    for (let y = rad; y < h - rad; y++) {
      for (let x = rad; x < w - rad; x++) {
        const p = y * w + x;
        if (mask[p] === 0) {
          let sum = 0;
          let count = 0;
          for (let dy = -rad; dy <= rad; dy++) {
            for (let dx = -rad; dx <= rad; dx++) {
              sum += mask[(y + dy) * w + (x + dx)];
              count++;
            }
          }
          const avg = sum / count;
          if (avg > 0) blendMask[p] = Math.min(0.65, avg);
        }
      }
    }
  }

  for (let p = 0; p < w * h; p++) {
    const m = blendMask[p];
    if (m > 0) {
      const idx = p * 4;
      data[idx] = Math.round(data[idx] * (1 - m) + repR * m);
      data[idx + 1] = Math.round(data[idx + 1] * (1 - m) + repG * m);
      data[idx + 2] = Math.round(data[idx + 2] * (1 - m) + repB * m);
      data[idx + 3] = 255;
    }
  }

  ctx.putImageData(imageData, 0, 0);
  return canvas;
}

export function cleanSignatureOnCanvas(
  img: HTMLImageElement,
  options: {
    paperThreshold: number; // 120 - 235
    inkBoost: number; // 0 - 100
    pureBlackInk: boolean;
    transparentBg: boolean;
  }
): HTMLCanvasElement {
  const maxDim = 1600;
  const scale = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight));
  const w = Math.max(1, Math.round(img.naturalWidth * scale));
  const h = Math.max(1, Math.round(img.naturalHeight * scale));

  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) throw new Error('Canvas 2D context unavailable.');

  ctx.drawImage(img, 0, 0, w, h);
  const imageData = ctx.getImageData(0, 0, w, h);
  const data = imageData.data;

  const thresh = options.paperThreshold;
  const boostFactor = 1 + options.inkBoost / 45;

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;

    if (lum >= thresh) {
      if (options.transparentBg) {
        data[i + 3] = 0;
      } else {
        data[i] = 255;
        data[i + 1] = 255;
        data[i + 2] = 255;
        data[i + 3] = 255;
      }
    } else {
      // Darken ink smoothly near threshold
      const strength = Math.min(1, ((thresh - lum) / thresh) * boostFactor);
      if (options.pureBlackInk) {
        const val = Math.round(255 * (1 - strength));
        data[i] = val;
        data[i + 1] = val;
        data[i + 2] = val;
        data[i + 3] = options.transparentBg ? Math.round(strength * 255) : 255;
      } else {
        const darkMul = Math.max(0.15, 1 - strength * 0.55);
        data[i] = Math.round(r * darkMul);
        data[i + 1] = Math.round(g * darkMul);
        data[i + 2] = Math.round(b * darkMul);
        data[i + 3] = 255;
      }
    }
  }

  ctx.putImageData(imageData, 0, 0);
  return canvas;
}

export function buildPassportSheetCanvas(
  singlePhotoCanvas: HTMLCanvasElement,
  sheetType: '4x6-6' | '4x6-8' | 'a4-12',
  addCutBorder = true
): HTMLCanvasElement {
  const configs = {
    '4x6-6': { sheetW: 1800, sheetH: 1200, cols: 3, rows: 2, photoW: 413, photoH: 531 },
    '4x6-8': { sheetW: 1800, sheetH: 1200, cols: 4, rows: 2, photoW: 400, photoH: 514 },
    'a4-12': { sheetW: 2480, sheetH: 3508, cols: 4, rows: 3, photoW: 413, photoH: 531 },
  };
  const cfg = configs[sheetType];
  const sheet = document.createElement('canvas');
  sheet.width = cfg.sheetW;
  sheet.height = cfg.sheetH;
  const ctx = sheet.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context unavailable.');

  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, cfg.sheetW, cfg.sheetH);

  const gap = 36;
  const totalGridW = cfg.cols * cfg.photoW + (cfg.cols - 1) * gap;
  const totalGridH = cfg.rows * cfg.photoH + (cfg.rows - 1) * gap;
  const startX = Math.round((cfg.sheetW - totalGridW) / 2);
  const startY = Math.round((cfg.sheetH - totalGridH) / 2);

  for (let r = 0; r < cfg.rows; r++) {
    for (let c = 0; c < cfg.cols; c++) {
      const x = startX + c * (cfg.photoW + gap);
      const y = startY + r * (cfg.photoH + gap);
      ctx.drawImage(singlePhotoCanvas, x, y, cfg.photoW, cfg.photoH);
      if (addCutBorder) {
        ctx.strokeStyle = '#CBD5E1';
        ctx.lineWidth = 2;
        ctx.strokeRect(x, y, cfg.photoW, cfg.photoH);
      }
    }
  }

  return sheet;
}
