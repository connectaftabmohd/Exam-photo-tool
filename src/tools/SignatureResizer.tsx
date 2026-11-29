import { useEffect, useRef, useState } from 'react';
import { RotateCw, Sparkles } from 'lucide-react';
import { ImageUploader } from '../components/ImageUploader';
import { ImagePreview } from '../components/ImagePreview';
import {
  cleanSignatureOnCanvas,
  fileToDataOrObjectUrl,
  loadImageElement,
  renderCroppedCanvas,
} from '../utils/imageProcessing';
import { compressCanvasToTargetKb, CompressionResult } from '../utils/compression';
import { getDownloadFilename } from '../utils/validation';

const SIGNATURE_PRESETS = [
  { label: '140 × 60 px (SSC/RRB)', w: 140, h: 60, kb: 18 },
  { label: '200 × 80 px (Standard)', w: 200, h: 80, kb: 20 },
  { label: '300 × 120 px (Crisp)', w: 300, h: 120, kb: 30 },
  { label: '500 × 250 px (UPSC Wide)', w: 500, h: 250, kb: 50 },
];

export function SignatureResizer() {
  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [sourceUrl, setSourceUrl] = useState('');
  const [sourceDims, setSourceDims] = useState({ w: 0, h: 0 });

  const [widthPx, setWidthPx] = useState(200);
  const [heightPx, setHeightPx] = useState(80);
  const [targetKb, setTargetKb] = useState(20);
  const [format, setFormat] = useState<'image/jpeg' | 'image/png'>('image/jpeg');

  const [zoom, setZoom] = useState(1);
  const [panX, setPanX] = useState(0);
  const [panY, setPanY] = useState(0);
  const [rotation, setRotation] = useState(0);
  const [whitenPaper, setWhitenPaper] = useState(false);

  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<CompressionResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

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
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to load signature image.');
    }
  };

  useEffect(() => {
    if (!sourceUrl) return;
    let cancelled = false;

    const process = async () => {
      setIsProcessing(true);
      try {
        const img = await loadImageElement(sourceUrl);
        let workingImg: HTMLImageElement | HTMLCanvasElement = img;

        if (whitenPaper) {
          const cleaned = cleanSignatureOnCanvas(img, {
            paperThreshold: 190,
            inkBoost: 45,
            pureBlackInk: true,
            transparentBg: false,
          });
          const dataUrl = cleaned.toDataURL('image/png');
          workingImg = await loadImageElement(dataUrl);
        }

        const canvas = renderCroppedCanvas(workingImg, {
          targetWidth: Math.max(40, widthPx),
          targetHeight: Math.max(20, heightPx),
          zoom,
          panX,
          panY,
          rotationDeg: rotation,
          flipH: false,
          backgroundColor: '#FFFFFF',
        });

        const compressed = await compressCanvasToTargetKb(canvas, Math.max(5, targetKb), format, false);
        if (cancelled) {
          URL.revokeObjectURL(compressed.url);
          return;
        }
        if (resultUrlRef.current) URL.revokeObjectURL(resultUrlRef.current);
        resultUrlRef.current = compressed.url;
        setResult(compressed);
      } catch (err) {
        if (!cancelled) setErrorMsg(err instanceof Error ? err.message : 'Signature processing failed.');
      } finally {
        if (!cancelled) setIsProcessing(false);
      }
    };

    const timer = window.setTimeout(process, 120);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [sourceUrl, widthPx, heightPx, targetKb, format, zoom, panX, panY, rotation, whitenPaper]);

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
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium text-slate-500 mr-1">Signature Presets:</span>
        {SIGNATURE_PRESETS.map((p) => {
          const active = widthPx === p.w && heightPx === p.h;
          return (
            <button
              key={p.label}
              type="button"
              onClick={() => {
                setWidthPx(p.w);
                setHeightPx(p.h);
                setTargetKb(p.kb);
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                active
                  ? 'bg-[#155EEF] text-white border-[#155EEF]'
                  : 'bg-white text-[#172033] border-[#E2E8F0] hover:border-[#155EEF]/50'
              }`}
            >
              {p.label}
            </button>
          );
        })}
      </div>

      {!sourceUrl ? (
        <ImageUploader
          onFilesSelected={handleFilesSelected}
          label="Upload Handwritten Signature Scan"
          helperText="Supports JPG, JPEG, PNG, and WebP. Crop tightly and whiten paper locally."
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 bg-white border border-[#E2E8F0] rounded-xl p-5 space-y-4">
            <h2 className="font-display text-base font-semibold text-[#172033]">
              Signature Controls
            </h2>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="sig-w" className="block text-xs font-medium text-slate-700 mb-1">
                  Width (px)
                </label>
                <input
                  id="sig-w"
                  type="number"
                  min={40}
                  max={2000}
                  value={widthPx}
                  onChange={(e) => setWidthPx(Math.max(40, parseInt(e.target.value || '140', 10)))}
                  className="w-full px-3 py-2 text-sm font-mono tabular-nums border border-[#E2E8F0] rounded-lg"
                />
              </div>
              <div>
                <label htmlFor="sig-h" className="block text-xs font-medium text-slate-700 mb-1">
                  Height (px)
                </label>
                <input
                  id="sig-h"
                  type="number"
                  min={20}
                  max={2000}
                  value={heightPx}
                  onChange={(e) => setHeightPx(Math.max(20, parseInt(e.target.value || '60', 10)))}
                  className="w-full px-3 py-2 text-sm font-mono tabular-nums border border-[#E2E8F0] rounded-lg"
                />
              </div>
              <div>
                <label htmlFor="sig-kb" className="block text-xs font-medium text-slate-700 mb-1">
                  Target Max KB
                </label>
                <input
                  id="sig-kb"
                  type="number"
                  min={5}
                  max={500}
                  value={targetKb}
                  onChange={(e) => setTargetKb(Math.max(5, parseInt(e.target.value || '20', 10)))}
                  className="w-full px-3 py-2 text-sm font-mono tabular-nums border border-[#E2E8F0] rounded-lg"
                />
              </div>
              <div>
                <label htmlFor="sig-fmt" className="block text-xs font-medium text-slate-700 mb-1">
                  Format
                </label>
                <select
                  id="sig-fmt"
                  value={format}
                  onChange={(e) => setFormat(e.target.value as 'image/jpeg' | 'image/png')}
                  className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg bg-white"
                >
                  <option value="image/jpeg">JPG (.jpg)</option>
                  <option value="image/png">PNG (.png)</option>
                </select>
              </div>
            </div>

            <div className="space-y-3 pt-2 border-t border-[#E2E8F0]">
              <div>
                <label htmlFor="sig-zoom" className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                  <span>Crop Tightness (Zoom)</span>
                  <span className="font-mono tabular-nums">{zoom.toFixed(2)}×</span>
                </label>
                <input
                  id="sig-zoom"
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
                  <label htmlFor="sig-px" className="block text-xs font-medium text-slate-700 mb-1">
                    Shift Left / Right
                  </label>
                  <input
                    id="sig-px"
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
                  <label htmlFor="sig-py" className="block text-xs font-medium text-slate-700 mb-1">
                    Shift Up / Down
                  </label>
                  <input
                    id="sig-py"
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

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setRotation((r) => (r + 90) % 360)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium border border-[#E2E8F0] rounded-lg bg-slate-50 hover:bg-slate-100"
                >
                  <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Rotate 90°</span>
                </button>
                <button
                  type="button"
                  onClick={() => setWhitenPaper((w) => !w)}
                  className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium border rounded-lg transition-colors ${
                    whitenPaper
                      ? 'bg-[#155EEF] text-white border-[#155EEF]'
                      : 'bg-slate-50 text-[#172033] border-[#E2E8F0] hover:bg-slate-100'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{whitenPaper ? 'Pure White & Dark Ink: On' : 'Boost Ink & Whiten Paper'}</span>
                </button>
              </div>
            </div>
          </div>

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
                outputLabel="Resized Signature Preview"
                downloadFilename={getDownloadFilename(
                  sourceFile?.name || 'signature',
                  'resized',
                  format === 'image/png' ? 'png' : 'jpg'
                )}
                isProcessing={isProcessing}
                onReset={handleReset}
                targetMaxKb={targetKb}
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
}
