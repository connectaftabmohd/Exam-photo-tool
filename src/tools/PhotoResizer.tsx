import { useEffect, useRef, useState } from 'react';
import { ExternalLink, FlipHorizontal2, RefreshCw, RotateCcw, RotateCw } from 'lucide-react';
import { EXAM_PRESETS } from '../data/examPresets';
import { ImageUploader } from '../components/ImageUploader';
import { ImagePreview } from '../components/ImagePreview';
import {
  fileToDataOrObjectUrl,
  loadImageElement,
  renderCroppedCanvas,
} from '../utils/imageProcessing';
import { compressCanvasToTargetKb, CompressionResult } from '../utils/compression';
import { getDownloadFilename } from '../utils/validation';

interface PhotoResizerProps {
  examKey: string;
}

export function PhotoResizer({ examKey }: PhotoResizerProps) {
  const preset = EXAM_PRESETS[examKey] || EXAM_PRESETS['ssc-photo-resizer'];

  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [sourceUrl, setSourceUrl] = useState<string>('');
  const [sourceDims, setSourceDims] = useState<{ w: number; h: number }>({ w: 0, h: 0 });

  const [widthPx, setWidthPx] = useState<number>(preset.widthPx);
  const [heightPx, setHeightPx] = useState<number>(preset.heightPx);
  const [targetKb, setTargetKb] = useState<number>(preset.defaultTargetKb);
  const [format, setFormat] = useState<'image/jpeg' | 'image/png'>(preset.defaultFormat);
  const [extLabel, setExtLabel] = useState<'jpg' | 'jpeg' | 'png'>('jpg');

  const [zoom, setZoom] = useState<number>(1);
  const [panX, setPanX] = useState<number>(0);
  const [panY, setPanY] = useState<number>(0);
  const [rotation, setRotation] = useState<number>(0);
  const [flipH, setFlipH] = useState<boolean>(false);

  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [result, setResult] = useState<CompressionResult | null>(null);

  const resultUrlRef = useRef<string | null>(null);
  const sourceUrlRef = useRef<string | null>(null);
  const dragStartRef = useRef<{ x: number; y: number; startPanX: number; startPanY: number } | null>(null);

  // Sync preset defaults when navigating between exam pages
  useEffect(() => {
    setWidthPx(preset.widthPx);
    setHeightPx(preset.heightPx);
    setTargetKb(preset.defaultTargetKb);
    setFormat(preset.defaultFormat);
    setExtLabel(preset.defaultFormat === 'image/png' ? 'png' : 'jpg');
    setZoom(1);
    setPanX(0);
    setPanY(0);
    setRotation(0);
    setFlipH(false);
  }, [preset]);

  // Cleanup object URLs on unmount
  useEffect(() => {
    return () => {
      if (sourceUrlRef.current) URL.revokeObjectURL(sourceUrlRef.current);
      if (resultUrlRef.current) URL.revokeObjectURL(resultUrlRef.current);
    };
  }, []);

  const handleFilesSelected = async (files: File[]) => {
    const file = files[0];
    if (!file) return;
    setErrorMsg(null);
    try {
      if (sourceUrlRef.current) URL.revokeObjectURL(sourceUrlRef.current);
      const { url, width, height } = await fileToDataOrObjectUrl(file);
      sourceUrlRef.current = url;
      setSourceFile(file);
      setSourceUrl(url);
      setSourceDims({ w: width, h: height });
      setZoom(1);
      setPanX(0);
      setPanY(0);
      setRotation(0);
      setFlipH(false);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to load image.');
    }
  };

  // Re-render whenever parameters change
  useEffect(() => {
    if (!sourceUrl) return;
    let cancelled = false;

    const process = async () => {
      setIsProcessing(true);
      setErrorMsg(null);
      try {
        const img = await loadImageElement(sourceUrl);
        const safeW = Math.max(40, Math.min(2500, widthPx || preset.widthPx));
        const safeH = Math.max(40, Math.min(2500, heightPx || preset.heightPx));
        const canvas = renderCroppedCanvas(img, {
          targetWidth: safeW,
          targetHeight: safeH,
          zoom,
          panX,
          panY,
          rotationDeg: rotation,
          flipH,
          backgroundColor: '#FFFFFF',
        });
        const compressed = await compressCanvasToTargetKb(
          canvas,
          Math.max(5, targetKb || preset.defaultTargetKb),
          format,
          false
        );
        if (cancelled) {
          URL.revokeObjectURL(compressed.url);
          return;
        }
        if (resultUrlRef.current) URL.revokeObjectURL(resultUrlRef.current);
        resultUrlRef.current = compressed.url;
        setResult(compressed);
      } catch (err) {
        if (!cancelled) {
          setErrorMsg(err instanceof Error ? err.message : 'Processing failed.');
        }
      } finally {
        if (!cancelled) setIsProcessing(false);
      }
    };

    const timer = window.setTimeout(process, 120);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [sourceUrl, widthPx, heightPx, targetKb, format, zoom, panX, panY, rotation, flipH, preset]);

  const handleReset = () => {
    if (sourceUrlRef.current) URL.revokeObjectURL(sourceUrlRef.current);
    if (resultUrlRef.current) URL.revokeObjectURL(resultUrlRef.current);
    sourceUrlRef.current = null;
    resultUrlRef.current = null;
    setSourceFile(null);
    setSourceUrl('');
    setResult(null);
    setErrorMsg(null);
  };

  return (
    <div className="space-y-6">
      {/* Configurable Official Preset Notice Bar */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span className="font-semibold text-[#172033]">{preset.examName}</span>
            <span aria-hidden="true">·</span>
            <span>Last verified: {preset.verifiedDate}</span>
            <span aria-hidden="true">·</span>
            <span>Configurable Preset</span>
          </div>
          <p className="text-sm text-slate-600">
            Typical window:{' '}
            <span className="font-mono tabular-nums font-medium text-[#172033]">
              {preset.physicalDimensions}
            </span>{' '}
            ·{' '}
            <span className="font-mono tabular-nums font-medium text-[#172033]">
              {preset.minKb}–{preset.maxKb} KB
            </span>{' '}
            ({preset.supportedFormats.join(' / ')})
          </p>
        </div>

        <a
          href={preset.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#155EEF] hover:underline whitespace-nowrap shrink-0"
        >
          <span>{preset.sourceName}</span>
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>

      {/* Alternate Presets */}
      {preset.alternatePresets && preset.alternatePresets.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-slate-500 mr-1">Quick Presets:</span>
          {preset.alternatePresets.map((alt) => {
            const active = widthPx === alt.widthPx && heightPx === alt.heightPx;
            return (
              <button
                key={alt.label}
                type="button"
                onClick={() => {
                  setWidthPx(alt.widthPx);
                  setHeightPx(alt.heightPx);
                  setTargetKb(alt.defaultTargetKb);
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#155EEF] text-white border-[#155EEF]'
                    : 'bg-white text-[#172033] border-[#E2E8F0] hover:border-[#155EEF]/50'
                }`}
              >
                {alt.label}
              </button>
            );
          })}
        </div>
      )}

      {!sourceUrl ? (
        <ImageUploader
          onFilesSelected={handleFilesSelected}
          label={`Upload ${preset.documentType === 'signature' ? 'Signature' : 'Photograph'} for ${preset.examName}`}
          helperText={`Supports ${preset.supportedFormats.join(', ')} and PNG/WebP inputs. Resizes locally in your browser.`}
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Controls Panel */}
          <div className="lg:col-span-5 bg-white border border-[#E2E8F0] rounded-xl p-5 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
              <h2 className="font-display text-base font-semibold text-[#172033]">
                Crop &amp; Output Settings
              </h2>
              <button
                type="button"
                onClick={() => {
                  setZoom(1);
                  setPanX(0);
                  setPanY(0);
                  setRotation(0);
                  setFlipH(false);
                }}
                className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-[#155EEF]"
              >
                <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset Framing</span>
              </button>
            </div>

            {/* Interactive Drag Crop Box */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>Drag image to reposition inside crop box</span>
                <span className="font-mono tabular-nums">{Math.round(zoom * 100)}%</span>
              </div>
              <div
                className="relative mx-auto bg-slate-100 border border-[#E2E8F0] rounded-lg overflow-hidden cursor-grab active:cursor-grabbing select-none"
                style={{
                  width: '100%',
                  maxWidth: '280px',
                  aspectRatio: `${Math.max(40, widthPx)} / ${Math.max(40, heightPx)}`,
                  maxHeight: '300px',
                }}
                onPointerDown={(e) => {
                  (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
                  dragStartRef.current = {
                    x: e.clientX,
                    y: e.clientY,
                    startPanX: panX,
                    startPanY: panY,
                  };
                }}
                onPointerMove={(e) => {
                  if (!dragStartRef.current) return;
                  const dx = (e.clientX - dragStartRef.current.x) / 140;
                  const dy = (e.clientY - dragStartRef.current.y) / 140;
                  setPanX(Math.max(-1, Math.min(1, dragStartRef.current.startPanX + dx)));
                  setPanY(Math.max(-1, Math.min(1, dragStartRef.current.startPanY + dy)));
                }}
                onPointerUp={() => {
                  dragStartRef.current = null;
                }}
              >
                <img
                  src={result?.url || sourceUrl}
                  alt="Interactive crop preview"
                  draggable={false}
                  className="w-full h-full object-contain pointer-events-none"
                />
                {/* Subtle rule-of-thirds guides */}
                <div className="pointer-events-none absolute inset-0 border border-[#155EEF]/30">
                  <div className="absolute inset-x-0 top-1/3 border-t border-dashed border-white/60" />
                  <div className="absolute inset-x-0 top-2/3 border-t border-dashed border-white/60" />
                </div>
              </div>
            </div>

            {/* Zoom & Rotation */}
            <div className="space-y-3">
              <div>
                <label htmlFor="exam-zoom" className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                  <span>Zoom Level</span>
                  <span className="font-mono tabular-nums">{zoom.toFixed(2)}×</span>
                </label>
                <input
                  id="exam-zoom"
                  type="range"
                  min={1}
                  max={3}
                  step={0.05}
                  value={zoom}
                  onChange={(e) => setZoom(parseFloat(e.target.value))}
                  className="w-full accent-[#155EEF]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="exam-pan-x" className="text-xs font-medium text-slate-700 block mb-1">
                    Horizontal Pan
                  </label>
                  <input
                    id="exam-pan-x"
                    type="range"
                    min={-1}
                    max={1}
                    step={0.05}
                    value={panX}
                    onChange={(e) => setPanX(parseFloat(e.target.value))}
                    className="w-full accent-[#155EEF]"
                  />
                </div>
                <div>
                  <label htmlFor="exam-pan-y" className="text-xs font-medium text-slate-700 block mb-1">
                    Vertical Pan
                  </label>
                  <input
                    id="exam-pan-y"
                    type="range"
                    min={-1}
                    max={1}
                    step={0.05}
                    value={panY}
                    onChange={(e) => setPanY(parseFloat(e.target.value))}
                    className="w-full accent-[#155EEF]"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setRotation((r) => (r + 270) % 360)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-[#172033] bg-slate-50 border border-[#E2E8F0] hover:bg-slate-100 rounded-lg"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>90° Left</span>
                </button>
                <button
                  type="button"
                  onClick={() => setRotation((r) => (r + 90) % 360)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-[#172033] bg-slate-50 border border-[#E2E8F0] hover:bg-slate-100 rounded-lg"
                >
                  <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>90° Right</span>
                </button>
                <button
                  type="button"
                  onClick={() => setFlipH((f) => !f)}
                  className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium border rounded-lg ${
                    flipH
                      ? 'bg-[#155EEF]/10 text-[#155EEF] border-[#155EEF]/30'
                      : 'text-[#172033] bg-slate-50 border-[#E2E8F0] hover:bg-slate-100'
                  }`}
                >
                  <FlipHorizontal2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Flip</span>
                </button>
              </div>
            </div>

            {/* Dimensions, Target KB & Format */}
            <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[#E2E8F0]">
              <div>
                <label htmlFor="exam-width" className="block text-xs font-medium text-slate-700 mb-1">
                  Width (px)
                </label>
                <input
                  id="exam-width"
                  type="number"
                  min={40}
                  max={2500}
                  value={widthPx}
                  onChange={(e) => setWidthPx(Math.max(40, parseInt(e.target.value || '100', 10)))}
                  className="w-full px-3 py-2 text-sm font-mono tabular-nums border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#155EEF]"
                />
              </div>
              <div>
                <label htmlFor="exam-height" className="block text-xs font-medium text-slate-700 mb-1">
                  Height (px)
                </label>
                <input
                  id="exam-height"
                  type="number"
                  min={40}
                  max={2500}
                  value={heightPx}
                  onChange={(e) => setHeightPx(Math.max(40, parseInt(e.target.value || '100', 10)))}
                  className="w-full px-3 py-2 text-sm font-mono tabular-nums border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#155EEF]"
                />
              </div>
              <div>
                <label htmlFor="exam-target-kb" className="block text-xs font-medium text-slate-700 mb-1">
                  Target Max Size (KB)
                </label>
                <input
                  id="exam-target-kb"
                  type="number"
                  min={5}
                  max={2000}
                  value={targetKb}
                  onChange={(e) => setTargetKb(Math.max(5, parseInt(e.target.value || '20', 10)))}
                  className="w-full px-3 py-2 text-sm font-mono tabular-nums border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#155EEF]"
                />
              </div>
              <div>
                <label htmlFor="exam-format" className="block text-xs font-medium text-slate-700 mb-1">
                  Output Format
                </label>
                <select
                  id="exam-format"
                  value={extLabel}
                  onChange={(e) => {
                    const v = e.target.value as 'jpg' | 'jpeg' | 'png';
                    setExtLabel(v);
                    setFormat(v === 'png' ? 'image/png' : 'image/jpeg');
                  }}
                  className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#155EEF]"
                >
                  <option value="jpg">JPG (.jpg)</option>
                  <option value="jpeg">JPEG (.jpeg)</option>
                  {preset.supportedFormats.includes('PNG') && (
                    <option value="png">PNG (.png)</option>
                  )}
                </select>
              </div>
            </div>
          </div>

          {/* Preview & Download */}
          <div className="lg:col-span-7 space-y-4">
            {errorMsg && (
              <div className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800">
                {errorMsg}
              </div>
            )}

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
                outputLabel={`${preset.examName} Ready File`}
                downloadFilename={getDownloadFilename(
                  sourceFile?.name || 'exam-photo',
                  preset.id.replace('-resizer', ''),
                  extLabel
                )}
                isProcessing={isProcessing}
                onReset={handleReset}
                targetMaxKb={targetKb}
              />
            )}

            <div className="bg-slate-50 border border-[#E2E8F0] rounded-xl p-4 space-y-2">
              <p className="text-xs font-semibold text-[#172033]">
                Preset Guidelines ({preset.examName})
              </p>
              <ul className="space-y-1.5 text-xs text-slate-600 list-disc pl-4">
                {preset.notes.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
