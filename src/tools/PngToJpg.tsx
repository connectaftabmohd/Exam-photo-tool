import { useEffect, useRef, useState } from 'react';
import { ImageUploader } from '../components/ImageUploader';
import { ImagePreview } from '../components/ImagePreview';
import {
  fileToDataOrObjectUrl,
  loadImageElement,
  renderSimpleResizeCanvas,
} from '../utils/imageProcessing';
import { compressCanvasToTargetKb, CompressionResult } from '../utils/compression';
import { getDownloadFilename } from '../utils/validation';

export function PngToJpg() {
  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [sourceUrl, setSourceUrl] = useState('');
  const [sourceDims, setSourceDims] = useState({ w: 0, h: 0 });

  const [quality, setQuality] = useState(90);
  const [bgHex, setBgHex] = useState('#FFFFFF');
  const [maxWidth, setMaxWidth] = useState<number>(0);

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
    if (!sourceUrl || sourceDims.w === 0) return;
    let cancelled = false;

    const run = async () => {
      setIsProcessing(true);
      try {
        const img = await loadImageElement(sourceUrl);
        let outW = img.naturalWidth;
        let outH = img.naturalHeight;
        if (maxWidth > 0 && outW > maxWidth) {
          outH = Math.round((outH * maxWidth) / outW);
          outW = maxWidth;
        }
        const canvas = renderSimpleResizeCanvas(img, outW, outH, bgHex);
        const res = await compressCanvasToTargetKb(canvas, 8000, 'image/jpeg', false);
        // Apply user quality directly via re-encode
        const qBlob = await new Promise<Blob>((resolve, reject) =>
          canvas.toBlob(
            (b) => (b ? resolve(b) : reject(new Error('Failed to encode JPG'))),
            'image/jpeg',
            quality / 100
          )
        );
        URL.revokeObjectURL(res.url);
        const finalUrl = URL.createObjectURL(qBlob);
        if (cancelled) {
          URL.revokeObjectURL(finalUrl);
          return;
        }
        if (resultUrlRef.current) URL.revokeObjectURL(resultUrlRef.current);
        resultUrlRef.current = finalUrl;
        setResult({
          blob: qBlob,
          url: finalUrl,
          sizeBytes: qBlob.size,
          width: outW,
          height: outH,
          qualityUsed: quality / 100,
        });
      } finally {
        if (!cancelled) setIsProcessing(false);
      }
    };

    const t = window.setTimeout(run, 100);
    return () => {
      cancelled = true;
      window.clearTimeout(t);
    };
  }, [sourceUrl, sourceDims, quality, bgHex, maxWidth]);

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
          accept="image/png,image/webp,image/jpeg"
          label="Upload PNG Image to Convert to JPG"
          helperText="Transparent backgrounds are cleanly filled with White (#FFFFFF) before saving as a valid .jpg."
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 bg-white border border-[#E2E8F0] rounded-xl p-5 space-y-5">
            <h2 className="font-display text-base font-semibold text-[#172033]">
              JPG Conversion Settings
            </h2>

            <div>
              <label htmlFor="p2j-q" className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                <span>JPG Output Quality</span>
                <span className="font-mono tabular-nums">{quality}%</span>
              </label>
              <input
                id="p2j-q"
                type="range"
                min={20}
                max={100}
                step={5}
                value={quality}
                onChange={(e) => setQuality(parseInt(e.target.value, 10))}
                className="w-full accent-[#155EEF]"
              />
            </div>

            <div>
              <span className="block text-xs font-medium text-slate-700 mb-2">
                Transparency Fill Color
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {[
                  { label: 'Pure White', hex: '#FFFFFF' },
                  { label: 'Light Slate', hex: '#F1F5F9' },
                  { label: 'Light Blue', hex: '#DBEAFE' },
                ].map((c) => (
                  <button
                    key={c.hex}
                    type="button"
                    onClick={() => setBgHex(c.hex)}
                    className={`inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-lg border ${
                      bgHex === c.hex
                        ? 'border-[#155EEF] bg-[#155EEF]/8 text-[#155EEF]'
                        : 'border-[#E2E8F0] bg-white text-[#172033]'
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-sm border border-slate-300"
                      style={{ backgroundColor: c.hex }}
                    />
                    <span>{c.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="p2j-dim" className="block text-xs font-medium text-slate-700 mb-1">
                Optional Width Limit
              </label>
              <select
                id="p2j-dim"
                value={maxWidth}
                onChange={(e) => setMaxWidth(parseInt(e.target.value, 10))}
                className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg bg-white"
              >
                <option value={0}>Keep Original ({sourceDims.w}×{sourceDims.h} px)</option>
                <option value={800}>Max 800 px Wide</option>
                <option value={1200}>Max 1200 px Wide</option>
              </select>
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
                outputLabel="Converted JPG Preview"
                downloadFilename={getDownloadFilename(sourceFile?.name || 'converted', 'converted', 'jpg')}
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
