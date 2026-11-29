import { useEffect, useRef, useState } from 'react';
import { Archive, FileText } from 'lucide-react';
import { ImageUploader } from '../components/ImageUploader';
import { ImagePreview } from '../components/ImagePreview';
import {
  buildPassportSheetCanvas,
  canvasToBlob,
  fileToDataOrObjectUrl,
  loadImageElement,
  renderCroppedCanvas,
} from '../utils/imageProcessing';
import { compressCanvasToTargetKb, CompressionResult } from '../utils/compression';
import { generateSheetPdfWithJsPdf } from '../utils/pdfProcessing';
import { createZipArchive } from '../utils/zipProcessing';
import { getDownloadFilename } from '../utils/validation';

const PASSPORT_SIZES = [
  { id: '35x45', label: 'India Standard (35 × 45 mm)', w: 413, h: 531 },
  { id: '2x2', label: '2 × 2 Inch (51 × 51 mm)', w: 600, h: 600 },
  { id: '35x35', label: 'Square (35 × 35 mm)', w: 413, h: 413 },
];

type ExportLayout = 'single' | '4x6-6' | '4x6-8' | 'a4-12';

export function PassportMaker() {
  const [sourceFile, setSourceFile] = useState<File | null>(null);
  const [sourceUrl, setSourceUrl] = useState('');
  const [sourceDims, setSourceDims] = useState({ w: 0, h: 0 });

  const [sizeId, setSizeId] = useState('35x45');
  const [exportLayout, setExportLayout] = useState<ExportLayout>('single');
  const [targetKb, setTargetKb] = useState(120);
  const [cutGuides, setCutGuides] = useState(true);

  const [zoom, setZoom] = useState(1.05);
  const [panX, setPanX] = useState(0);
  const [panY, setPanY] = useState(0);

  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<CompressionResult | null>(null);
  const [sheetPdfUrl, setSheetPdfUrl] = useState<string | null>(null);
  const [bundleZipUrl, setBundleZipUrl] = useState<string | null>(null);
  const [isBundling, setIsBundling] = useState(false);

  const sourceUrlRef = useRef<string | null>(null);
  const resultUrlRef = useRef<string | null>(null);
  const pdfUrlRef = useRef<string | null>(null);
  const zipUrlRef = useRef<string | null>(null);

  useEffect(() => {
    return () => {
      if (sourceUrlRef.current) URL.revokeObjectURL(sourceUrlRef.current);
      if (resultUrlRef.current) URL.revokeObjectURL(resultUrlRef.current);
      if (pdfUrlRef.current) URL.revokeObjectURL(pdfUrlRef.current);
      if (zipUrlRef.current) URL.revokeObjectURL(zipUrlRef.current);
    };
  }, []);

  const selectedSize = PASSPORT_SIZES.find((s) => s.id === sizeId) || PASSPORT_SIZES[0];

  const handleFilesSelected = async (files: File[]) => {
    const file = files[0];
    if (!file) return;
    if (sourceUrlRef.current) URL.revokeObjectURL(sourceUrlRef.current);
    const { url, width, height } = await fileToDataOrObjectUrl(file);
    sourceUrlRef.current = url;
    setSourceFile(file);
    setSourceUrl(url);
    setSourceDims({ w: width, h: height });
    setZoom(1.05);
    setPanX(0);
    setPanY(0);
  };

  useEffect(() => {
    if (!sourceUrl) return;
    let cancelled = false;

    const process = async () => {
      setIsProcessing(true);
      try {
        const img = await loadImageElement(sourceUrl);
        const singleCanvas = renderCroppedCanvas(img, {
          targetWidth: selectedSize.w,
          targetHeight: selectedSize.h,
          zoom,
          panX,
          panY,
          rotationDeg: 0,
          flipH: false,
          backgroundColor: '#FFFFFF',
        });

        const finalCanvas =
          exportLayout === 'single'
            ? singleCanvas
            : buildPassportSheetCanvas(singleCanvas, exportLayout, cutGuides);

        const effectiveKb = exportLayout === 'single' ? targetKb : Math.max(400, targetKb * 4);
        const compressed = await compressCanvasToTargetKb(finalCanvas, effectiveKb, 'image/jpeg', false);
        if (cancelled) {
          URL.revokeObjectURL(compressed.url);
          return;
        }
        if (resultUrlRef.current) URL.revokeObjectURL(resultUrlRef.current);
        resultUrlRef.current = compressed.url;
        setResult(compressed);

        // Generate print-ready PDF using jsPDF when sheet mode is selected
        if (exportLayout !== 'single') {
          const isLandscape = exportLayout !== 'a4-12';
          const format: 'a4' | [number, number] = exportLayout === 'a4-12' ? 'a4' : [101.6, 152.4];
          const pdf = generateSheetPdfWithJsPdf(finalCanvas, isLandscape ? 'landscape' : 'portrait', format);
          if (pdfUrlRef.current) URL.revokeObjectURL(pdfUrlRef.current);
          pdfUrlRef.current = pdf.url;
          setSheetPdfUrl(pdf.url);
        } else {
          if (pdfUrlRef.current) URL.revokeObjectURL(pdfUrlRef.current);
          pdfUrlRef.current = null;
          setSheetPdfUrl(null);
        }

        if (zipUrlRef.current) URL.revokeObjectURL(zipUrlRef.current);
        zipUrlRef.current = null;
        setBundleZipUrl(null);
      } finally {
        if (!cancelled) setIsProcessing(false);
      }
    };

    const timer = window.setTimeout(process, 120);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [sourceUrl, selectedSize, exportLayout, targetKb, cutGuides, zoom, panX, panY]);

  const handleBuildBundleZip = async () => {
    if (!sourceUrl) return;
    setIsBundling(true);
    try {
      const img = await loadImageElement(sourceUrl);
      const singleCanvas = renderCroppedCanvas(img, {
        targetWidth: selectedSize.w,
        targetHeight: selectedSize.h,
        zoom,
        panX,
        panY,
        rotationDeg: 0,
        flipH: false,
        backgroundColor: '#FFFFFF',
      });
      const singleCompressed = await compressCanvasToTargetKb(singleCanvas, targetKb, 'image/jpeg', false);
      const sheetCanvas = buildPassportSheetCanvas(singleCanvas, '4x6-8', cutGuides);
      const sheetBlob = await canvasToBlob(sheetCanvas, 'image/jpeg', 0.94);
      const pdf = generateSheetPdfWithJsPdf(sheetCanvas, 'landscape', [101.6, 152.4]);

      const base = (sourceFile?.name || 'passport').replace(/\.[^/.]+$/, '');
      const zip = await createZipArchive([
        { filename: `${base}-single-digital.jpg`, blob: singleCompressed.blob },
        { filename: `${base}-4x6-8copies-sheet.jpg`, blob: sheetBlob },
        { filename: `${base}-4x6-printable.pdf`, blob: pdf.blob },
      ]);

      URL.revokeObjectURL(singleCompressed.url);
      URL.revokeObjectURL(pdf.url);
      if (zipUrlRef.current) URL.revokeObjectURL(zipUrlRef.current);
      zipUrlRef.current = zip.url;
      setBundleZipUrl(zip.url);
    } finally {
      setIsBundling(false);
    }
  };

  const handleReset = () => {
    if (sourceUrlRef.current) URL.revokeObjectURL(sourceUrlRef.current);
    if (resultUrlRef.current) URL.revokeObjectURL(resultUrlRef.current);
    if (pdfUrlRef.current) URL.revokeObjectURL(pdfUrlRef.current);
    if (zipUrlRef.current) URL.revokeObjectURL(zipUrlRef.current);
    sourceUrlRef.current = null;
    resultUrlRef.current = null;
    pdfUrlRef.current = null;
    zipUrlRef.current = null;
    setSourceFile(null);
    setSourceUrl('');
    setResult(null);
    setSheetPdfUrl(null);
    setBundleZipUrl(null);
  };

  return (
    <div className="space-y-6">
      {!sourceUrl ? (
        <ImageUploader
          onFilesSelected={handleFilesSelected}
          label="Upload Portrait Photo for Passport Framing"
          helperText="Create single digital passport photos, printable 4×6 and A4 sheets (JPG & PDF), or download a complete ZIP bundle."
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 bg-white border border-[#E2E8F0] rounded-xl p-5 space-y-5">
            <h2 className="font-display text-base font-semibold text-[#172033]">
              Passport &amp; Print Sheet Options
            </h2>

            <div className="space-y-2">
              <span className="block text-xs font-medium text-slate-700">Passport Size</span>
              <div className="grid grid-cols-1 gap-2">
                {PASSPORT_SIZES.map((sz) => (
                  <button
                    key={sz.id}
                    type="button"
                    onClick={() => setSizeId(sz.id)}
                    className={`px-3 py-2 text-left text-xs font-medium rounded-lg border transition-colors flex justify-between ${
                      sizeId === sz.id
                        ? 'bg-[#155EEF]/10 text-[#155EEF] border-[#155EEF]'
                        : 'bg-white text-[#172033] border-[#E2E8F0] hover:bg-slate-50'
                    }`}
                  >
                    <span>{sz.label}</span>
                    <span className="font-mono tabular-nums">{sz.w}×{sz.h}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-[#E2E8F0]">
              <label htmlFor="pp-layout" className="block text-xs font-medium text-slate-700">
                Download Mode
              </label>
              <select
                id="pp-layout"
                value={exportLayout}
                onChange={(e) => setExportLayout(e.target.value as ExportLayout)}
                className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg bg-white"
              >
                <option value="single">Single Digital Passport Photo</option>
                <option value="4x6-6">4×6 Inch Print Sheet (6 Photos)</option>
                <option value="4x6-8">4×6 Inch Print Sheet (8 Photos)</option>
                <option value="a4-12">A4 Print Sheet (12 Photos)</option>
              </select>
            </div>

            {exportLayout !== 'single' ? (
              <label className="flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={cutGuides}
                  onChange={(e) => setCutGuides(e.target.checked)}
                  className="rounded border-slate-300 text-[#155EEF]"
                />
                <span>Include thin cutting border around each copy</span>
              </label>
            ) : (
              <div>
                <label htmlFor="pp-kb" className="block text-xs font-medium text-slate-700 mb-1">
                  Target Max KB (Digital Photo)
                </label>
                <input
                  id="pp-kb"
                  type="number"
                  min={15}
                  max={500}
                  value={targetKb}
                  onChange={(e) => setTargetKb(Math.max(15, parseInt(e.target.value || '100', 10)))}
                  className="w-full px-3 py-2 text-sm font-mono tabular-nums border border-[#E2E8F0] rounded-lg"
                />
              </div>
            )}

            <div className="space-y-3 pt-2 border-t border-[#E2E8F0]">
              <div>
                <label htmlFor="pp-zoom" className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                  <span>Zoom</span>
                  <span className="font-mono tabular-nums">{zoom.toFixed(2)}×</span>
                </label>
                <input
                  id="pp-zoom"
                  type="range"
                  min={1}
                  max={2.8}
                  step={0.05}
                  value={zoom}
                  onChange={(e) => setZoom(parseFloat(e.target.value))}
                  className="w-full accent-[#155EEF]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="pp-px" className="block text-xs font-medium text-slate-700 mb-1">
                    Horizontal Align
                  </label>
                  <input
                    id="pp-px"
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
                  <label htmlFor="pp-py" className="block text-xs font-medium text-slate-700 mb-1">
                    Vertical Align
                  </label>
                  <input
                    id="pp-py"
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
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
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
                outputLabel={exportLayout === 'single' ? 'Single Passport Photo' : 'Printable Passport Sheet'}
                downloadFilename={getDownloadFilename(
                  sourceFile?.name || 'passport-photo',
                  exportLayout === 'single' ? 'passport' : `sheet-${exportLayout}`,
                  'jpg'
                )}
                isProcessing={isProcessing}
                onReset={handleReset}
                targetMaxKb={exportLayout === 'single' ? targetKb : undefined}
              />
            )}

            {/* Print PDF & Complete ZIP Bundle Actions */}
            <div className="bg-white border border-[#E2E8F0] rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs sm:text-sm text-slate-600">
                Need both digital &amp; print-shop files?
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                {sheetPdfUrl && (
                  <a
                    href={sheetPdfUrl}
                    download={getDownloadFilename(
                      sourceFile?.name || 'passport-sheet',
                      `print-${exportLayout}`,
                      'pdf'
                    )}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#172033] bg-slate-50 border border-[#E2E8F0] hover:bg-slate-100 rounded-lg transition-colors"
                  >
                    <FileText className="w-3.5 h-3.5 text-[#155EEF]" aria-hidden="true" />
                    <span>Download Print PDF</span>
                  </a>
                )}

                {bundleZipUrl ? (
                  <a
                    href={bundleZipUrl}
                    download={getDownloadFilename(sourceFile?.name || 'passport', 'bundle', 'jpg').replace('.jpg', '.zip')}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors"
                  >
                    <Archive className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Save ZIP Bundle</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled={isBundling}
                    onClick={handleBuildBundleZip}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#155EEF] bg-[#155EEF]/8 hover:bg-[#155EEF]/15 rounded-lg transition-colors disabled:opacity-60"
                  >
                    <Archive className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{isBundling ? 'Creating ZIP…' : 'Prepare All-in-One ZIP'}</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
