import { PDFDocument, PageSizes } from 'pdf-lib';
import { jsPDF } from 'jspdf';
import { canvasToBlob, loadImageElement } from './imageProcessing';

export interface PdfImageItem {
  id: string;
  file: File;
  previewUrl: string;
  name: string;
  width: number;
  height: number;
}

export interface PdfBuildOptions {
  pageSize: 'a4' | 'letter' | 'fit';
  orientation: 'portrait' | 'landscape' | 'auto';
  marginPt: number; // e.g., 24 pt
  jpegQuality: number; // 0.6 - 0.95
}

export interface PdfBuildResult {
  blob: Blob;
  url: string;
  sizeBytes: number;
  pageCount: number;
}

export async function generatePdfFromImages(
  items: PdfImageItem[],
  options: PdfBuildOptions
): Promise<PdfBuildResult> {
  if (items.length === 0) {
    throw new Error('Please add at least one image before generating a PDF.');
  }

  const pdfDoc = await PDFDocument.create();

  for (const item of items) {
    const img = await loadImageElement(item.previewUrl);

    // Normalize via Canvas to clean JPEG bytes (handles WebP, PNG alpha, and orientation cleanly)
    const canvas = document.createElement('canvas');
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D context unavailable.');
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0);

    const jpgBlob = await canvasToBlob(canvas, 'image/jpeg', options.jpegQuality);
    const jpgBytes = new Uint8Array(await jpgBlob.arrayBuffer());
    const embeddedImage = await pdfDoc.embedJpg(jpgBytes);

    let pageW: number;
    let pageH: number;

    if (options.pageSize === 'fit') {
      pageW = embeddedImage.width;
      pageH = embeddedImage.height;
      const page = pdfDoc.addPage([pageW, pageH]);
      page.drawImage(embeddedImage, { x: 0, y: 0, width: pageW, height: pageH });
      continue;
    }

    const baseSize = options.pageSize === 'letter' ? PageSizes.Letter : PageSizes.A4;
    const isImageLandscape = embeddedImage.width > embeddedImage.height;

    const useLandscape =
      options.orientation === 'landscape' ||
      (options.orientation === 'auto' && isImageLandscape);

    pageW = useLandscape ? baseSize[1] : baseSize[0];
    pageH = useLandscape ? baseSize[0] : baseSize[1];

    const page = pdfDoc.addPage([pageW, pageH]);
    const margin = Math.max(0, Math.min(72, options.marginPt));
    const availW = pageW - margin * 2;
    const availH = pageH - margin * 2;

    const scale = Math.min(availW / embeddedImage.width, availH / embeddedImage.height);
    const drawW = embeddedImage.width * scale;
    const drawH = embeddedImage.height * scale;
    const drawX = (pageW - drawW) / 2;
    const drawY = (pageH - drawH) / 2;

    page.drawImage(embeddedImage, {
      x: drawX,
      y: drawY,
      width: drawW,
      height: drawH,
    });
  }

  const pdfBytes = await pdfDoc.save();
  const blob = new Blob([new Uint8Array(pdfBytes)], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);

  return {
    blob,
    url,
    sizeBytes: blob.size,
    pageCount: items.length,
  };
}

export function generateSheetPdfWithJsPdf(
  sheetCanvas: HTMLCanvasElement,
  orientation: 'portrait' | 'landscape',
  format: 'a4' | [number, number] = 'a4'
): { blob: Blob; url: string } {
  const doc = new jsPDF({
    orientation,
    unit: 'mm',
    format,
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const imgData = sheetCanvas.toDataURL('image/jpeg', 0.94);

  const scale = Math.min(pageWidth / sheetCanvas.width, pageHeight / sheetCanvas.height);
  const drawW = sheetCanvas.width * scale;
  const drawH = sheetCanvas.height * scale;
  const x = (pageWidth - drawW) / 2;
  const y = (pageHeight - drawH) / 2;

  doc.addImage(imgData, 'JPEG', x, y, drawW, drawH);
  const blob = doc.output('blob');
  const url = URL.createObjectURL(blob);
  return { blob, url };
}

