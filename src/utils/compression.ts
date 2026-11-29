import imageCompression from 'browser-image-compression';
import { canvasToBlob, loadImageElement } from './imageProcessing';

export interface CompressionResult {
  blob: Blob;
  url: string;
  sizeBytes: number;
  width: number;
  height: number;
  qualityUsed: number;
}

export async function compressCanvasToTargetKb(
  canvas: HTMLCanvasElement,
  targetKb: number,
  mimeType: 'image/jpeg' | 'image/png' | 'image/webp' = 'image/jpeg',
  allowAutoDownscale = false
): Promise<CompressionResult> {
  const targetBytes = Math.max(2048, targetKb * 1024);

  if (mimeType === 'image/png') {
    const rawBlob = await canvasToBlob(canvas, 'image/png', 1);
    if (rawBlob.size <= targetBytes) {
      return {
        blob: rawBlob,
        url: URL.createObjectURL(rawBlob),
        sizeBytes: rawBlob.size,
        width: canvas.width,
        height: canvas.height,
        qualityUsed: 1,
      };
    }
    const file = new File([rawBlob], 'image.png', { type: 'image/png' });
    const compressed = await imageCompression(file, {
      maxSizeMB: targetKb / 1024,
      useWebWorker: false,
      initialQuality: 0.85,
    });
    return {
      blob: compressed,
      url: URL.createObjectURL(compressed),
      sizeBytes: compressed.size,
      width: canvas.width,
      height: canvas.height,
      qualityUsed: 0.85,
    };
  }

  // Binary search over JPEG/WebP quality (0.08 to 0.98)
  let low = 0.08;
  let high = 0.98;
  let bestBlob: Blob | null = null;
  let bestQuality = 0.85;

  for (let step = 0; step < 9; step++) {
    const mid = (low + high) / 2;
    const candidate = await canvasToBlob(canvas, mimeType, mid);
    if (candidate.size <= targetBytes) {
      bestBlob = candidate;
      bestQuality = mid;
      low = mid;
    } else {
      high = mid;
    }
  }

  if (!bestBlob) {
    bestBlob = await canvasToBlob(canvas, mimeType, 0.08);
    bestQuality = 0.08;
  }

  // Optional gentle downscale if minimum quality still exceeds target
  let finalWidth = canvas.width;
  let finalHeight = canvas.height;

  if (allowAutoDownscale && bestBlob.size > targetBytes) {
    let scale = 0.85;
    let workingCanvas = canvas;
    while (bestBlob.size > targetBytes && scale >= 0.25) {
      const scaledW = Math.max(60, Math.round(canvas.width * scale));
      const scaledH = Math.max(60, Math.round(canvas.height * scale));
      const tmp = document.createElement('canvas');
      tmp.width = scaledW;
      tmp.height = scaledH;
      const ctx = tmp.getContext('2d');
      if (ctx) {
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(workingCanvas, 0, 0, scaledW, scaledH);
        const testBlob = await canvasToBlob(tmp, mimeType, 0.72);
        if (testBlob.size <= targetBytes) {
          bestBlob = testBlob;
          bestQuality = 0.72;
          finalWidth = scaledW;
          finalHeight = scaledH;
          break;
        }
        bestBlob = testBlob;
        finalWidth = scaledW;
        finalHeight = scaledH;
      }
      scale -= 0.15;
    }
  }

  return {
    blob: bestBlob,
    url: URL.createObjectURL(bestBlob),
    sizeBytes: bestBlob.size,
    width: finalWidth,
    height: finalHeight,
    qualityUsed: Math.round(bestQuality * 100) / 100,
  };
}

export async function compressFileByQualityOrTarget(
  file: File,
  options: {
    mode: 'target-kb' | 'quality';
    targetKb: number;
    qualityPercent: number; // 10 - 100
    maxDimension: number; // 0 = keep original
    outputMime: 'image/jpeg' | 'image/webp' | 'image/png';
  }
): Promise<CompressionResult> {
  const objUrl = URL.createObjectURL(file);
  try {
    const img = await loadImageElement(objUrl);
    let outW = img.naturalWidth;
    let outH = img.naturalHeight;

    if (options.maxDimension > 0 && Math.max(outW, outH) > options.maxDimension) {
      const ratio = options.maxDimension / Math.max(outW, outH);
      outW = Math.round(outW * ratio);
      outH = Math.round(outH * ratio);
    }

    const canvas = document.createElement('canvas');
    canvas.width = outW;
    canvas.height = outH;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D context unavailable.');
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    if (options.outputMime === 'image/jpeg') {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, outW, outH);
    }
    ctx.drawImage(img, 0, 0, outW, outH);

    if (options.mode === 'quality') {
      const q = Math.max(0.1, Math.min(1, options.qualityPercent / 100));
      const blob = await canvasToBlob(canvas, options.outputMime, q);
      return {
        blob,
        url: URL.createObjectURL(blob),
        sizeBytes: blob.size,
        width: outW,
        height: outH,
        qualityUsed: q,
      };
    }

    return await compressCanvasToTargetKb(canvas, options.targetKb, options.outputMime, true);
  } finally {
    URL.revokeObjectURL(objUrl);
  }
}
