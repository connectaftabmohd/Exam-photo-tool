import { useEffect, useRef, useState } from 'react';
import { Lock, Unlock } from 'lucide-react';
import { ImageUploader } from '../components/ImageUploader';
import { ImagePreview } from '../components/ImagePreview';
import {
  fileToDataOrObjectUrl,
  loadImageElement,
  renderSimpleResizeCanvas,
} from '../utils/imageProcessing';
import { compressCanvasToTargetKb, CompressionResult } from '../utils/compression';
import { getDownloadFilename } from '../utils/validation';

type Unit = 'px' | 'cm' | 'mm';

export function ImageResizer() {
  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [sourceUrl, setSourceUrl] = useState('');
  const [sourceDims, setSourceDims] = useState({ w: 0, h: 0 });

  const [unit, setUnit] = useState<Unit>('px');
  const [dpi, setDpi] = useState<number>(300);
  const [widthInput, setWidthInput] = useState<number>(350);
  const [heightInput, setHeightInput] = useState<number>(450);
  const [lockAspect, setLockAspect] = useState<boolean>(false);

  const [limitKb, setLimitKb] = useState<boolean>(false);
  const [targetKb, setTargetKb] = useState<number>(50);
  const [outputMime, setOutputMime] = useState<'image/jpeg' | 'image/png' | 'image/webp'>('image/jpeg');

  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<CompressionResult | null>(null);

  const sourceUrlRef = useRef<string | null>(null);
  const resultUrlRef = useRef<string | null>(null);

  useEffect(() => {
    return () => {
      if (sourceUrlRef.current) URL.revokeObjectURL(sourceUrlRef.current);
      if (resultUrlRef.current) URL.revokeObjectURL(resultUrlRef.current);
    };
  }, []);

  const toPixels = (val: number, currentUnit: Unit, currentDpi: number) => {
    if (currentUnit === 'px') return Math.round(val);
    if (currentUnit === 'cm') return Math.round((val / 2.54) * currentDpi);
    return Math.round((val / 25.4) * currentDpi);
  };

  const handleFilesSelected = async (files: File[]) => {
    const file = files[0];
    if (!file) return;
    if (sourceUrlRef.current) URL.revokeObjectURL(sourceUrlRef.current);
    const { url, width, height } = await fileToDataOrObjectUrl(file);
    sourceUrlRef.current = url;
    setSourceFile(file);
    setSourceUrl(url);
    setSourceDims({ w: width, h: height });
    setUnit('px');
    setWidthInput(width);
    setHeightInput(height);
  };

  const handleUnitChange = (nextUnit: Unit) => {
    const pxW = toPixels(widthInput, unit, dpi);
    const pxH = toPixels(heightInput, unit, dpi);
    setUnit(nextUnit);
    if (nextUnit === 'px') {
      setWidthInput(pxW);
      setHeightInput(pxH);
    } else if (nextUnit === 'cm') {
      setWidthInput(Number(((pxW / dpi) * 2.54).toFixed(2)));
      setHeightInput(Number(((pxH / dpi) * 2.54).toFixed(2)));
    } else {
      setWidthInput(Number(((pxW / dpi) * 25.4).toFixed(1)));
      setHeightInput(Number(((pxH / dpi) * 25.4).toFixed(1)));
    }
  };

  const pxWidth = Math.max(16, Math.min(4000, toPixels(widthInput || 100, unit, dpi)));
  const pxHeight = Math.max(16, Math.min(4000, toPixels(heightInput || 100, unit, dpi)));

  useEffect(() => {
    if (!sourceUrl) return;
    let cancelled = false;

    const run = async () => {
      setIsProcessing(true);
      try {
        const img = await loadImageElement(sourceUrl);
        const canvas = renderSimpleResizeCanvas(
          img,
          pxWidth,
          pxHeight,
          outputMime === 'image/png' ? 'transparent' : '#FFFFFF'
        );
        const kb = limitKb ? targetKb : 4000;
        const res = await compressCanvasToTargetKb(canvas, kb, outputMime, false);
        if (cancelled) {
          URL.revokeObjectURL(res.url);
          return;
        }
        if (resultUrlRef.current) URL.revokeObjectURL(resultUrlRef.current);
        resultUrlRef.current = res.url;
        setResult(res);
      } finally {
        if (!cancelled) setIsProcessing(false);
      }
    };

    const t = window.setTimeout(run, 120);
    return () => {
      cancelled = true;
      window.clearTimeout(t);
    };
  }, [sourceUrl, pxWidth, pxHeight, limitKb, targetKb, outputMime]);

  const handleReset = () => {
    if (sourceUrlRef.current) URL.revokeObjectURL(sourceUrlRef.current);
    if (resultUrlRef.current) URL.revokeObjectURL(resultUrlRef.current);
    sourceUrlRef.current = null;
    resultUrlRef.current = null;
    setSourceFile(null);
    setSourceUrl('');
    setResult(null);
  };

  const ext = outputMime === 'image/png' ? 'png' : outputMime === 'image/webp' ? 'webp' : 'jpg';

  return (
    <div className="space-y-6">
      {!sourceUrl ? (
        <ImageUploader
          onFilesSelected={handleFilesSelected}
          label="Upload Image to Resize"
          helperText="Resize by exact pixels, centimeters, or millimeters with optional KB compression."
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 bg-white border border-[#E2E8F0] rounded-xl p-5 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-semibold text-[#172033]">
                Resize Dimensions
              </h2>
              <button
                type="button"
                onClick={() => setLockAspect((a) => !a)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md border ${
                  lockAspect
                    ? 'bg-[#155EEF]/10 text-[#155EEF] border-[#155EEF]/30'
                    : 'bg-slate-50 text-slate-600 border-[#E2E8F0]'
                }`}
              >
                {lockAspect ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
                <span>{lockAspect ? 'Ratio Locked' : 'Free Ratio'}</span>
              </button>
            </div>

            <div className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg">
              {(['px', 'cm', 'mm'] as Unit[]).map((u) => (
                <button
                  key={u}
                  type="button"
                  onClick={() => handleUnitChange(u)}
                  className={`py-1.5 text-xs font-medium rounded-md uppercase ${
                    unit === u ? 'bg-white text-[#172033] shadow-xs' : 'text-slate-600'
                  }`}
                >
                  {u}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="res-w" className="block text-xs font-medium text-slate-700 mb-1">
                  Width ({unit})
                </label>
                <input
                  id="res-w"
                  type="number"
                  step={unit === 'px' ? 1 : 0.1}
                  min={1}
                  value={widthInput}
                  onChange={(e) => {
                    const nextW = parseFloat(e.target.value || '1');
                    setWidthInput(nextW);
                    if (lockAspect && sourceDims.w > 0) {
                      setHeightInput(
                        unit === 'px'
                          ? Math.round((nextW * sourceDims.h) / sourceDims.w)
                          : Number(((nextW * sourceDims.h) / sourceDims.w).toFixed(2))
                      );
                    }
                  }}
                  className="w-full px-3 py-2 text-sm font-mono tabular-nums border border-[#E2E8F0] rounded-lg"
                />
              </div>
              <div>
                <label htmlFor="res-h" className="block text-xs font-medium text-slate-700 mb-1">
                  Height ({unit})
                </label>
                <input
                  id="res-h"
                  type="number"
                  step={unit === 'px' ? 1 : 0.1}
                  min={1}
                  value={heightInput}
                  onChange={(e) => {
                    const nextH = parseFloat(e.target.value || '1');
                    setHeightInput(nextH);
                    if (lockAspect && sourceDims.h > 0) {
                      setWidthInput(
                        unit === 'px'
                          ? Math.round((nextH * sourceDims.w) / sourceDims.h)
                          : Number(((nextH * sourceDims.w) / sourceDims.h).toFixed(2))
                      );
                    }
                  }}
                  className="w-full px-3 py-2 text-sm font-mono tabular-nums border border-[#E2E8F0] rounded-lg"
                />
              </div>
            </div>

            {unit !== 'px' && (
              <div>
                <label htmlFor="res-dpi" className="block text-xs font-medium text-slate-700 mb-1">
                  Print Resolution (DPI)
                </label>
                <select
                  id="res-dpi"
                  value={dpi}
                  onChange={(e) => setDpi(parseInt(e.target.value, 10))}
                  className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg bg-white"
                >
                  <option value={96}>96 DPI (Screen)</option>
                  <option value={200}>200 DPI (Exam Portal Standard)</option>
                  <option value={300}>300 DPI (Studio Print Quality)</option>
                </select>
                <p className="text-xs text-slate-500 mt-1 font-mono tabular-nums">
                  Converted pixel output: {pxWidth} × {pxHeight} px
                </p>
              </div>
            )}

            <div className="pt-2 border-t border-[#E2E8F0] space-y-3">
              <div>
                <label htmlFor="res-fmt" className="block text-xs font-medium text-slate-700 mb-1">
                  Output Format
                </label>
                <select
                  id="res-fmt"
                  value={outputMime}
                  onChange={(e) => setOutputMime(e.target.value as 'image/jpeg' | 'image/png' | 'image/webp')}
                  className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg bg-white"
                >
                  <option value="image/jpeg">JPG (.jpg)</option>
                  <option value="image/png">PNG (.png)</option>
                  <option value="image/webp">WebP (.webp)</option>
                </select>
              </div>

              <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={limitKb}
                  onChange={(e) => setLimitKb(e.target.checked)}
                  className="rounded border-slate-300 text-[#155EEF]"
                />
                <span>Cap maximum file size in KB</span>
              </label>

              {limitKb && (
                <div>
                  <label htmlFor="res-kb" className="block text-xs font-medium text-slate-700 mb-1">
                    Target Max KB
                  </label>
                  <input
                    id="res-kb"
                    type="number"
                    min={10}
                    max={2000}
                    value={targetKb}
                    onChange={(e) => setTargetKb(Math.max(10, parseInt(e.target.value || '50', 10)))}
                    className="w-full px-3 py-2 text-sm font-mono tabular-nums border border-[#E2E8F0] rounded-lg"
                  />
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-7">
            {result && (
              <ImagePreview
                originalUrl={sourceUrl}
                originalWidth={sourceDims.w}
                originalHeight={sourceDims.h}
                originalSizeBytes={sourceFile?.size}
                processedUrl={result.url}
                processedWidth={result.width}
                processedHeight={result.height}
                processedSizeBytes={result.sizeBytes}
                outputLabel="Resized Output"
                downloadFilename={getDownloadFilename(sourceFile?.name || 'image', `${pxWidth}x${pxHeight}`, ext)}
                isProcessing={isProcessing}
                onReset={handleReset}
                targetMaxKb={limitKb ? targetKb : undefined}
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
