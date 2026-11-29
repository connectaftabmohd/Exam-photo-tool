import { useEffect, useRef, useState } from 'react';
import { Crosshair, Info, Undo2 } from 'lucide-react';
import { ImageUploader } from '../components/ImageUploader';
import { ImagePreview } from '../components/ImagePreview';
import {
  fileToDataOrObjectUrl,
  loadImageElement,
  replaceBackgroundOnCanvas,
} from '../utils/imageProcessing';
import { compressCanvasToTargetKb, CompressionResult } from '../utils/compression';
import { getDownloadFilename } from '../utils/validation';

const BG_SWATCHES = [
  { label: 'Pure White', hex: '#FFFFFF' },
  { label: 'Off-White', hex: '#F8FAFC' },
  { label: 'Light Blue', hex: '#DBEAFE' },
  { label: 'Passport Blue', hex: '#2563EB' },
];

export function BackgroundChanger() {
  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [sourceUrl, setSourceUrl] = useState('');
  const [sourceDims, setSourceDims] = useState({ w: 0, h: 0 });

  const [seedPoints, setSeedPoints] = useState<{ xNorm: number; yNorm: number }[]>([
    { xNorm: 0.04, yNorm: 0.04 },
    { xNorm: 0.96, yNorm: 0.04 },
  ]);
  const [tolerance, setTolerance] = useState(38);
  const [feather, setFeather] = useState(4);
  const [replacementHex, setReplacementHex] = useState('#FFFFFF');
  const [floodFillOnly, setFloodFillOnly] = useState(true);
  const [outputMime, setOutputMime] = useState<'image/jpeg' | 'image/png'>('image/jpeg');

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
    setSeedPoints([
      { xNorm: 0.04, yNorm: 0.04 },
      { xNorm: 0.96, yNorm: 0.04 },
    ]);
  };

  useEffect(() => {
    if (!sourceUrl) return;
    let cancelled = false;

    const run = async () => {
      setIsProcessing(true);
      try {
        const img = await loadImageElement(sourceUrl);
        const canvas = replaceBackgroundOnCanvas(img, {
          seedPoints,
          tolerance,
          feather,
          replacementHex,
          floodFillFromBorders: floodFillOnly,
        });
        const res = await compressCanvasToTargetKb(canvas, 2500, outputMime, false);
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

    const t = window.setTimeout(run, 140);
    return () => {
      cancelled = true;
      window.clearTimeout(t);
    };
  }, [sourceUrl, seedPoints, tolerance, feather, replacementHex, floodFillOnly, outputMime]);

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
      <div className="bg-slate-50 border border-[#E2E8F0] rounded-xl p-4 flex items-start gap-3 text-xs sm:text-sm text-slate-600">
        <Info className="w-4 h-4 text-[#155EEF] shrink-0 mt-0.5" aria-hidden="true" />
        <p>
          <span className="font-semibold text-[#172033]">How local background replacement works:</span>{' '}
          This tool uses deterministic browser flood-fill and color sampling from your image edges (no remote AI server). It gives the cleanest results on portraits photographed against a relatively uniform wall.
        </p>
      </div>

      {!sourceUrl ? (
        <ImageUploader
          onFilesSelected={handleFilesSelected}
          label="Upload Portrait Photo to Change Background"
          helperText="Works best on photos with a plain wall background contrasting your hair and clothing."
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 bg-white border border-[#E2E8F0] rounded-xl p-5 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-semibold text-[#172033]">
                Background Sampling &amp; Fill
              </h2>
              <button
                type="button"
                onClick={() =>
                  setSeedPoints([
                    { xNorm: 0.04, yNorm: 0.04 },
                    { xNorm: 0.96, yNorm: 0.04 },
                  ])
                }
                className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-[#155EEF]"
              >
                <Undo2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset Points</span>
              </button>
            </div>

            {/* Interactive Click-to-Sample Original */}
            <div className="space-y-1.5">
              <p className="text-xs text-slate-600 flex items-center gap-1.5">
                <Crosshair className="w-3.5 h-3.5 text-[#155EEF]" aria-hidden="true" />
                <span>Click on the background wall below to add a sample point ({seedPoints.length} active)</span>
              </p>
              <div
                className="relative border border-[#E2E8F0] rounded-lg overflow-hidden bg-slate-100 cursor-crosshair"
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const xNorm = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
                  const yNorm = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
                  setSeedPoints((prev) => [...prev.slice(-4), { xNorm, yNorm }]);
                }}
              >
                <img
                  src={sourceUrl}
                  alt="Click background to sample color"
                  className="w-full max-h-56 object-contain mx-auto block"
                />
                {seedPoints.map((pt, i) => (
                  <span
                    key={i}
                    className="pointer-events-none absolute w-3 h-3 -ml-1.5 -mt-1.5 rounded-full border-2 border-white bg-[#155EEF] shadow"
                    style={{ left: `${pt.xNorm * 100}%`, top: `${pt.yNorm * 100}%` }}
                  />
                ))}
              </div>
            </div>

            <div>
              <span className="block text-xs font-medium text-slate-700 mb-2">
                New Background Color
              </span>
              <div className="grid grid-cols-2 gap-2 mb-2">
                {BG_SWATCHES.map((sw) => (
                  <button
                    key={sw.hex}
                    type="button"
                    onClick={() => setReplacementHex(sw.hex)}
                    className={`flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-lg border ${
                      replacementHex.toUpperCase() === sw.hex
                        ? 'border-[#155EEF] bg-[#155EEF]/8 text-[#155EEF]'
                        : 'border-[#E2E8F0] bg-white text-[#172033]'
                    }`}
                  >
                    <span
                      className="w-4 h-4 rounded-sm border border-slate-300 shrink-0"
                      style={{ backgroundColor: sw.hex }}
                    />
                    <span>{sw.label}</span>
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2 pt-1">
                <label htmlFor="bg-custom" className="text-xs text-slate-600">
                  Custom Color:
                </label>
                <input
                  id="bg-custom"
                  type="color"
                  value={replacementHex}
                  onChange={(e) => setReplacementHex(e.target.value)}
                  className="w-8 h-7 p-0 border border-[#E2E8F0] rounded cursor-pointer"
                />
                <span className="font-mono text-xs text-slate-500 uppercase">{replacementHex}</span>
              </div>
            </div>

            <div className="space-y-3 pt-2 border-t border-[#E2E8F0]">
              <div>
                <label htmlFor="bg-tol" className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                  <span>Color Tolerance</span>
                  <span className="font-mono tabular-nums">{tolerance}</span>
                </label>
                <input
                  id="bg-tol"
                  type="range"
                  min={10}
                  max={100}
                  step={2}
                  value={tolerance}
                  onChange={(e) => setTolerance(parseInt(e.target.value, 10))}
                  className="w-full accent-[#155EEF]"
                />
              </div>
              <div>
                <label htmlFor="bg-fth" className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                  <span>Edge Feathering</span>
                  <span className="font-mono tabular-nums">{feather}</span>
                </label>
                <input
                  id="bg-fth"
                  type="range"
                  min={0}
                  max={10}
                  step={1}
                  value={feather}
                  onChange={(e) => setFeather(parseInt(e.target.value, 10))}
                  className="w-full accent-[#155EEF]"
                />
              </div>

              <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={floodFillOnly}
                  onChange={(e) => setFloodFillOnly(e.target.checked)}
                  className="rounded border-slate-300 text-[#155EEF]"
                />
                <span>Keep enclosed subject areas protected (Edge Flood-Fill)</span>
              </label>

              <div>
                <label htmlFor="bg-fmt" className="block text-xs font-medium text-slate-700 mb-1">
                  Output Format
                </label>
                <select
                  id="bg-fmt"
                  value={outputMime}
                  onChange={(e) => setOutputMime(e.target.value as 'image/jpeg' | 'image/png')}
                  className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg bg-white"
                >
                  <option value="image/jpeg">JPG (.jpg)</option>
                  <option value="image/png">PNG (.png)</option>
                </select>
              </div>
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
                outputLabel="Updated Background Preview"
                downloadFilename={getDownloadFilename(
                  sourceFile?.name || 'photo',
                  'bg-replaced',
                  outputMime === 'image/png' ? 'png' : 'jpg'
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
