import { useEffect, useRef, useState } from 'react';
import { ImageUploader } from '../components/ImageUploader';
import { ImagePreview } from '../components/ImagePreview';
import {
  cleanSignatureOnCanvas,
  fileToDataOrObjectUrl,
  loadImageElement,
} from '../utils/imageProcessing';
import { compressCanvasToTargetKb, CompressionResult } from '../utils/compression';
import { getDownloadFilename } from '../utils/validation';

export function SignatureCleaner() {
  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [sourceUrl, setSourceUrl] = useState('');
  const [sourceDims, setSourceDims] = useState({ w: 0, h: 0 });

  const [paperThreshold, setPaperThreshold] = useState(185);
  const [inkBoost, setInkBoost] = useState(40);
  const [pureBlackInk, setPureBlackInk] = useState(true);
  const [transparentBg, setTransparentBg] = useState(false);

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

  const handleFilesSelected = async (files: File[]) => {
    const file = files[0];
    if (!file) return;
    if (sourceUrlRef.current) URL.revokeObjectURL(sourceUrlRef.current);
    const { url, width, height } = await fileToDataOrObjectUrl(file);
    sourceUrlRef.current = url;
    setSourceFile(file);
    setSourceUrl(url);
    setSourceDims({ w: width, h: height });
  };

  useEffect(() => {
    if (!sourceUrl) return;
    let cancelled = false;

    const run = async () => {
      setIsProcessing(true);
      try {
        const img = await loadImageElement(sourceUrl);
        const canvas = cleanSignatureOnCanvas(img, {
          paperThreshold,
          inkBoost,
          pureBlackInk,
          transparentBg,
        });
        const mime = transparentBg ? 'image/png' : 'image/jpeg';
        const res = await compressCanvasToTargetKb(canvas, 800, mime, false);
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

    const t = window.setTimeout(run, 100);
    return () => {
      cancelled = true;
      window.clearTimeout(t);
    };
  }, [sourceUrl, paperThreshold, inkBoost, pureBlackInk, transparentBg]);

  const handleReset = () => {
    if (sourceUrlRef.current) URL.revokeObjectURL(sourceUrlRef.current);
    if (resultUrlRef.current) URL.revokeObjectURL(resultUrlRef.current);
    sourceUrlRef.current = null;
    resultUrlRef.current = null;
    setSourceFile(null);
    setSourceUrl('');
    setResult(null);
  };

  return (
    <div className="space-y-6">
      {!sourceUrl ? (
        <ImageUploader
          onFilesSelected={handleFilesSelected}
          label="Upload Photographed or Scanned Signature"
          helperText="Removes grey paper cast and enhances ink strokes purely in your browser."
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 bg-white border border-[#E2E8F0] rounded-xl p-5 space-y-5">
            <h2 className="font-display text-base font-semibold text-[#172033]">
              Paper &amp; Ink Cleanup Controls
            </h2>

            <div>
              <label htmlFor="sc-thresh" className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                <span>Paper Whiteness Threshold</span>
                <span className="font-mono tabular-nums">{paperThreshold}</span>
              </label>
              <input
                id="sc-thresh"
                type="range"
                min={110}
                max={240}
                step={5}
                value={paperThreshold}
                onChange={(e) => setPaperThreshold(parseInt(e.target.value, 10))}
                className="w-full accent-[#155EEF]"
              />
              <p className="text-xs text-slate-500 mt-1">
                Lower if shadows remain; raise if faint pen strokes disappear.
              </p>
            </div>

            <div>
              <label htmlFor="sc-ink" className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                <span>Ink Darkness Boost</span>
                <span className="font-mono tabular-nums">{inkBoost}%</span>
              </label>
              <input
                id="sc-ink"
                type="range"
                min={0}
                max={100}
                step={5}
                value={inkBoost}
                onChange={(e) => setInkBoost(parseInt(e.target.value, 10))}
                className="w-full accent-[#155EEF]"
              />
            </div>

            <div className="space-y-2.5 pt-2 border-t border-[#E2E8F0]">
              <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={pureBlackInk}
                  onChange={(e) => setPureBlackInk(e.target.checked)}
                  className="rounded border-slate-300 text-[#155EEF]"
                />
                <span>Convert ink to crisp high-contrast Black</span>
              </label>

              <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={transparentBg}
                  onChange={(e) => setTransparentBg(e.target.checked)}
                  className="rounded border-slate-300 text-[#155EEF]"
                />
                <span>Export transparent background (PNG) instead of Pure White JPG</span>
              </label>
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
                outputLabel="Cleaned Signature Preview"
                downloadFilename={getDownloadFilename(
                  sourceFile?.name || 'signature',
                  'cleaned',
                  transparentBg ? 'png' : 'jpg'
                )}
                isProcessing={isProcessing}
                onReset={handleReset}
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
