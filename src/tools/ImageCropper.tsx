import { useEffect, useRef, useState } from 'react';
import { FlipHorizontal2, RotateCcw, RotateCw } from 'lucide-react';
import { ImageUploader } from '../components/ImageUploader';
import { ImagePreview } from '../components/ImagePreview';
import {
  fileToDataOrObjectUrl,
  loadImageElement,
  renderCroppedCanvas,
} from '../utils/imageProcessing';
import { compressCanvasToTargetKb, CompressionResult } from '../utils/compression';
import { getDownloadFilename } from '../utils/validation';

const ASPECT_PRESETS = [
  { id: '3.5:4.5', label: 'Passport (3.5:4.5)', ratio: 3.5 / 4.5 },
  { id: '1:1', label: 'Square (1:1)', ratio: 1 },
  { id: '2:1', label: 'Signature (2:1)', ratio: 2 },
  { id: '4:3', label: 'Document (4:3)', ratio: 4 / 3 },
  { id: '16:9', label: 'Widescreen (16:9)', ratio: 16 / 9 },
  { id: 'free', label: 'Original Ratio', ratio: 0 },
];

export function ImageCropper() {
  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [sourceUrl, setSourceUrl] = useState('');
  const [sourceDims, setSourceDims] = useState({ w: 0, h: 0 });

  const [aspectId, setAspectId] = useState('3.5:4.5');
  const [zoom, setZoom] = useState(1.1);
  const [panX, setPanX] = useState(0);
  const [panY, setPanY] = useState(0);
  const [rotation, setRotation] = useState(0);
  const [flipH, setFlipH] = useState(false);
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
    setZoom(1.1);
    setPanX(0);
    setPanY(0);
    setRotation(0);
    setFlipH(false);
  };

  useEffect(() => {
    if (!sourceUrl || sourceDims.w === 0) return;
    let cancelled = false;

    const run = async () => {
      setIsProcessing(true);
      try {
        const img = await loadImageElement(sourceUrl);
        const chosen = ASPECT_PRESETS.find((a) => a.id === aspectId) || ASPECT_PRESETS[0];
        const ratio = chosen.ratio > 0 ? chosen.ratio : sourceDims.w / sourceDims.h;

        const baseLong = Math.min(1200, Math.max(sourceDims.w, sourceDims.h));
        const targetW = ratio >= 1 ? baseLong : Math.round(baseLong * ratio);
        const targetH = ratio >= 1 ? Math.round(baseLong / ratio) : baseLong;

        const canvas = renderCroppedCanvas(img, {
          targetWidth: targetW,
          targetHeight: targetH,
          zoom,
          panX,
          panY,
          rotationDeg: rotation,
          flipH,
          backgroundColor: '#FFFFFF',
        });

        const res = await compressCanvasToTargetKb(canvas, 3000, outputMime, false);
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
  }, [sourceUrl, sourceDims, aspectId, zoom, panX, panY, rotation, flipH, outputMime]);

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
          label="Upload Photo or Document to Crop"
          helperText="Crop with exam aspect ratios, rotation, flip, and zoom right inside your browser."
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 bg-white border border-[#E2E8F0] rounded-xl p-5 space-y-5">
            <h2 className="font-display text-base font-semibold text-[#172033]">
              Crop &amp; Transform Controls
            </h2>

            <div>
              <span className="block text-xs font-medium text-slate-700 mb-2">Aspect Ratio</span>
              <div className="grid grid-cols-2 gap-2">
                {ASPECT_PRESETS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setAspectId(p.id)}
                    className={`px-3 py-2 text-xs font-medium rounded-lg border text-left transition-colors ${
                      aspectId === p.id
                        ? 'bg-[#155EEF] text-white border-[#155EEF]'
                        : 'bg-white text-[#172033] border-[#E2E8F0] hover:bg-slate-50'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3 pt-2 border-t border-[#E2E8F0]">
              <div>
                <label htmlFor="crop-zoom" className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                  <span>Crop Zoom</span>
                  <span className="font-mono tabular-nums">{zoom.toFixed(2)}×</span>
                </label>
                <input
                  id="crop-zoom"
                  type="range"
                  min={1}
                  max={3.5}
                  step={0.05}
                  value={zoom}
                  onChange={(e) => setZoom(parseFloat(e.target.value))}
                  className="w-full accent-[#155EEF]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="crop-px" className="block text-xs font-medium text-slate-700 mb-1">
                    Horizontal Pan
                  </label>
                  <input
                    id="crop-px"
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
                  <label htmlFor="crop-py" className="block text-xs font-medium text-slate-700 mb-1">
                    Vertical Pan
                  </label>
                  <input
                    id="crop-py"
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
                  onClick={() => setRotation((r) => (r + 270) % 360)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium border border-[#E2E8F0] rounded-lg bg-slate-50 hover:bg-slate-100"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>90° Left</span>
                </button>
                <button
                  type="button"
                  onClick={() => setRotation((r) => (r + 90) % 360)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium border border-[#E2E8F0] rounded-lg bg-slate-50 hover:bg-slate-100"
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
                      : 'bg-slate-50 border-[#E2E8F0]'
                  }`}
                >
                  <FlipHorizontal2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Flip</span>
                </button>
              </div>
            </div>

            <div className="pt-2 border-t border-[#E2E8F0]">
              <label htmlFor="crop-fmt" className="block text-xs font-medium text-slate-700 mb-1">
                Output Format
              </label>
              <select
                id="crop-fmt"
                value={outputMime}
                onChange={(e) => setOutputMime(e.target.value as 'image/jpeg' | 'image/png')}
                className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg bg-white"
              >
                <option value="image/jpeg">JPG (.jpg)</option>
                <option value="image/png">PNG (.png)</option>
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
                outputLabel="Cropped Preview"
                downloadFilename={getDownloadFilename(
                  sourceFile?.name || 'image',
                  'cropped',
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
