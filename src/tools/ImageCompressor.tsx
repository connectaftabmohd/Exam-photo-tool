import { useEffect, useRef, useState } from 'react';
import { Archive, Download, Plus, Trash2 } from 'lucide-react';
import { ImageUploader } from '../components/ImageUploader';
import { ImagePreview } from '../components/ImagePreview';
import { fileToDataOrObjectUrl } from '../utils/imageProcessing';
import { compressFileByQualityOrTarget, CompressionResult } from '../utils/compression';
import { createZipArchive } from '../utils/zipProcessing';
import { formatFileSize, getDownloadFilename, validateImageFile } from '../utils/validation';

interface ImageCompressorProps {
  defaultTargetKb?: number;
  fixedTargetPreset?: number;
}

interface BatchResultItem {
  id: string;
  file: File;
  result: CompressionResult;
  downloadName: string;
}

export function ImageCompressor({ defaultTargetKb = 50, fixedTargetPreset }: ImageCompressorProps) {
  const [sourceFiles, setSourceFiles] = useState<File[]>([]);
  const [sourceUrl, setSourceUrl] = useState('');
  const [sourceDims, setSourceDims] = useState({ w: 0, h: 0 });

  const [mode, setMode] = useState<'target-kb' | 'quality'>('target-kb');
  const [targetKb, setTargetKb] = useState<number>(defaultTargetKb);
  const [qualityPercent, setQualityPercent] = useState<number>(75);
  const [maxDimension, setMaxDimension] = useState<number>(
    fixedTargetPreset && fixedTargetPreset <= 20 ? 450 : fixedTargetPreset && fixedTargetPreset <= 50 ? 600 : 1200
  );
  const [outputMime, setOutputMime] = useState<'image/jpeg' | 'image/webp' | 'image/png'>('image/jpeg');

  const [isProcessing, setIsProcessing] = useState(false);
  const [singleResult, setSingleResult] = useState<CompressionResult | null>(null);
  const [batchResults, setBatchResults] = useState<BatchResultItem[]>([]);
  const [zipInfo, setZipInfo] = useState<{ url: string; sizeBytes: number } | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const addMoreRef = useRef<HTMLInputElement>(null);
  const sourceUrlRef = useRef<string | null>(null);
  const singleUrlRef = useRef<string | null>(null);
  const batchUrlsRef = useRef<string[]>([]);
  const zipUrlRef = useRef<string | null>(null);

  useEffect(() => {
    setTargetKb(defaultTargetKb);
    if (fixedTargetPreset && fixedTargetPreset <= 20) {
      setMaxDimension(450);
    } else if (fixedTargetPreset && fixedTargetPreset <= 50) {
      setMaxDimension(600);
    } else {
      setMaxDimension(1200);
    }
    setMode('target-kb');
  }, [defaultTargetKb, fixedTargetPreset]);

  useEffect(() => {
    return () => {
      if (sourceUrlRef.current) URL.revokeObjectURL(sourceUrlRef.current);
      if (singleUrlRef.current) URL.revokeObjectURL(singleUrlRef.current);
      batchUrlsRef.current.forEach((u) => URL.revokeObjectURL(u));
      if (zipUrlRef.current) URL.revokeObjectURL(zipUrlRef.current);
    };
  }, []);

  const handleFilesSelected = async (files: File[]) => {
    setErrorMsg(null);
    const valid = files.filter((f) => validateImageFile(f).valid);
    if (valid.length === 0) return;

    if (sourceFiles.length === 0 && valid.length === 1) {
      try {
        if (sourceUrlRef.current) URL.revokeObjectURL(sourceUrlRef.current);
        const { url, width, height } = await fileToDataOrObjectUrl(valid[0]);
        sourceUrlRef.current = url;
        setSourceUrl(url);
        setSourceDims({ w: width, h: height });
      } catch (err) {
        setErrorMsg(err instanceof Error ? err.message : 'Unable to read image.');
        return;
      }
    }

    setSourceFiles((prev) => [...prev, ...valid]);
  };

  const ext = outputMime === 'image/png' ? 'png' : outputMime === 'image/webp' ? 'webp' : 'jpg';

  useEffect(() => {
    if (sourceFiles.length === 0) return;
    let cancelled = false;

    const run = async () => {
      setIsProcessing(true);
      setErrorMsg(null);
      try {
        if (sourceFiles.length === 1) {
          const res = await compressFileByQualityOrTarget(sourceFiles[0], {
            mode,
            targetKb: Math.max(4, targetKb),
            qualityPercent,
            maxDimension,
            outputMime,
          });
          if (cancelled) {
            URL.revokeObjectURL(res.url);
            return;
          }
          if (singleUrlRef.current) URL.revokeObjectURL(singleUrlRef.current);
          singleUrlRef.current = res.url;
          setSingleResult(res);
          setBatchResults([]);
          if (zipUrlRef.current) URL.revokeObjectURL(zipUrlRef.current);
          zipUrlRef.current = null;
          setZipInfo(null);
        } else {
          const nextBatch: BatchResultItem[] = [];
          const newUrls: string[] = [];

          for (let i = 0; i < sourceFiles.length; i++) {
            const file = sourceFiles[i];
            const res = await compressFileByQualityOrTarget(file, {
              mode,
              targetKb: Math.max(4, targetKb),
              qualityPercent,
              maxDimension,
              outputMime,
            });
            newUrls.push(res.url);
            nextBatch.push({
              id: `${file.name}-${i}`,
              file,
              result: res,
              downloadName: getDownloadFilename(file.name, 'compressed', ext),
            });
          }

          if (cancelled) {
            newUrls.forEach((u) => URL.revokeObjectURL(u));
            return;
          }

          batchUrlsRef.current.forEach((u) => URL.revokeObjectURL(u));
          batchUrlsRef.current = newUrls;
          setBatchResults(nextBatch);
          setSingleResult(null);

          const zip = await createZipArchive(
            nextBatch.map((b) => ({ filename: b.downloadName, blob: b.result.blob }))
          );
          if (cancelled) {
            URL.revokeObjectURL(zip.url);
            return;
          }
          if (zipUrlRef.current) URL.revokeObjectURL(zipUrlRef.current);
          zipUrlRef.current = zip.url;
          setZipInfo({ url: zip.url, sizeBytes: zip.sizeBytes });
        }
      } catch (err) {
        if (!cancelled) setErrorMsg(err instanceof Error ? err.message : 'Compression failed.');
      } finally {
        if (!cancelled) setIsProcessing(false);
      }
    };

    const t = window.setTimeout(run, 120);
    return () => {
      cancelled = true;
      window.clearTimeout(t);
    };
  }, [sourceFiles, mode, targetKb, qualityPercent, maxDimension, outputMime, ext]);

  const handleReset = () => {
    if (sourceUrlRef.current) URL.revokeObjectURL(sourceUrlRef.current);
    if (singleUrlRef.current) URL.revokeObjectURL(singleUrlRef.current);
    batchUrlsRef.current.forEach((u) => URL.revokeObjectURL(u));
    if (zipUrlRef.current) URL.revokeObjectURL(zipUrlRef.current);
    sourceUrlRef.current = null;
    singleUrlRef.current = null;
    batchUrlsRef.current = [];
    zipUrlRef.current = null;
    setSourceFiles([]);
    setSourceUrl('');
    setSingleResult(null);
    setBatchResults([]);
    setZipInfo(null);
  };

  const singleFile = sourceFiles[0];
  const savedPct =
    singleFile && singleResult
      ? Math.max(0, Math.round(((singleFile.size - singleResult.sizeBytes) / singleFile.size) * 100))
      : 0;

  return (
    <div className="space-y-6">
      {sourceFiles.length === 0 ? (
        <ImageUploader
          multiple
          onFilesSelected={handleFilesSelected}
          label={
            fixedTargetPreset
              ? `Upload Image(s) to Compress Under ${fixedTargetPreset} KB`
              : 'Upload Image(s) to Compress'
          }
          helperText="Upload one image for instant preview or multiple images for batch compression with ZIP download."
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 bg-white border border-[#E2E8F0] rounded-xl p-5 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-semibold text-[#172033]">
                Compression Settings
              </h2>
              <div>
                <input
                  ref={addMoreRef}
                  type="file"
                  multiple
                  accept="image/jpeg,image/jpg,image/png,image/webp"
                  className="sr-only"
                  onChange={(e) => {
                    if (e.target.files) handleFilesSelected(Array.from(e.target.files));
                    e.target.value = '';
                  }}
                />
                <button
                  type="button"
                  onClick={() => addMoreRef.current?.click()}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#155EEF] hover:underline"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Add More</span>
                </button>
              </div>
            </div>

            {/* Segmented Mode Control */}
            <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-lg">
              <button
                type="button"
                onClick={() => setMode('target-kb')}
                className={`py-2 px-3 text-xs font-medium rounded-md transition-colors ${
                  mode === 'target-kb'
                    ? 'bg-white text-[#172033] shadow-xs'
                    : 'text-slate-600 hover:text-[#172033]'
                }`}
              >
                Target Size (KB)
              </button>
              <button
                type="button"
                onClick={() => setMode('quality')}
                className={`py-2 px-3 text-xs font-medium rounded-md transition-colors ${
                  mode === 'quality'
                    ? 'bg-white text-[#172033] shadow-xs'
                    : 'text-slate-600 hover:text-[#172033]'
                }`}
              >
                Quality Slider
              </button>
            </div>

            {mode === 'target-kb' ? (
              <div className="space-y-2.5">
                <label htmlFor="comp-kb" className="block text-xs font-medium text-slate-700">
                  Maximum Output Size (KB)
                </label>
                <input
                  id="comp-kb"
                  type="number"
                  min={5}
                  max={5000}
                  value={targetKb}
                  onChange={(e) => setTargetKb(Math.max(5, parseInt(e.target.value || '20', 10)))}
                  className="w-full px-3 py-2 text-sm font-mono tabular-nums border border-[#E2E8F0] rounded-lg"
                />
                <div className="flex flex-wrap gap-2">
                  {[18, 45, 90, 180].map((kb) => (
                    <button
                      key={kb}
                      type="button"
                      onClick={() => setTargetKb(kb)}
                      className={`px-2.5 py-1 text-xs font-mono tabular-nums rounded-md border ${
                        targetKb === kb
                          ? 'bg-[#155EEF] text-white border-[#155EEF]'
                          : 'bg-slate-50 text-slate-700 border-[#E2E8F0]'
                      }`}
                    >
                      ≤ {kb === 18 ? 20 : kb === 45 ? 50 : kb === 90 ? 100 : 200} KB
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div>
                <label htmlFor="comp-q" className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                  <span>JPEG / WebP Quality</span>
                  <span className="font-mono tabular-nums">{qualityPercent}%</span>
                </label>
                <input
                  id="comp-q"
                  type="range"
                  min={10}
                  max={100}
                  step={5}
                  value={qualityPercent}
                  onChange={(e) => setQualityPercent(parseInt(e.target.value, 10))}
                  className="w-full accent-[#155EEF]"
                />
              </div>
            )}

            <div>
              <label htmlFor="comp-dim" className="block text-xs font-medium text-slate-700 mb-1">
                Max Width / Height Cap
              </label>
              <select
                id="comp-dim"
                value={maxDimension}
                onChange={(e) => setMaxDimension(parseInt(e.target.value, 10))}
                className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg bg-white"
              >
                <option value={0}>Keep Original Dimensions</option>
                <option value={450}>Max 450 px (Best for ≤ 20 KB)</option>
                <option value={600}>Max 600 px (Best for ≤ 50 KB)</option>
                <option value={1000}>Max 1000 px (Best for ≤ 100 KB)</option>
                <option value={1600}>Max 1600 px (Documents &amp; Scans)</option>
              </select>
            </div>

            <div>
              <label htmlFor="comp-fmt" className="block text-xs font-medium text-slate-700 mb-1">
                Output Format
              </label>
              <select
                id="comp-fmt"
                value={outputMime}
                onChange={(e) => setOutputMime(e.target.value as 'image/jpeg' | 'image/webp' | 'image/png')}
                className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg bg-white"
              >
                <option value="image/jpeg">JPG (.jpg) — Accepted by all exam portals</option>
                <option value="image/webp">WebP (.webp)</option>
                <option value="image/png">PNG (.png)</option>
              </select>
            </div>

            {singleFile && singleResult && sourceFiles.length === 1 && (
              <div className="p-3.5 rounded-lg bg-slate-50 border border-[#E2E8F0] text-xs space-y-1">
                <div className="flex justify-between">
                  <span className="text-slate-600">Original size:</span>
                  <span className="font-mono tabular-nums font-medium">{formatFileSize(singleFile.size)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Compressed size:</span>
                  <span className="font-mono tabular-nums font-semibold text-[#155EEF]">{formatFileSize(singleResult.sizeBytes)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">Reduction:</span>
                  <span className="font-mono tabular-nums font-medium text-emerald-700">{savedPct}% smaller</span>
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-7 space-y-4">
            {errorMsg && (
              <div className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800">
                {errorMsg}
              </div>
            )}

            {sourceFiles.length === 1 && singleResult && (
              <ImagePreview
                originalUrl={sourceUrl}
                originalWidth={sourceDims.w}
                originalHeight={sourceDims.h}
                originalSizeBytes={singleFile?.size}
                processedUrl={singleResult.url}
                processedWidth={singleResult.width}
                processedHeight={singleResult.height}
                processedSizeBytes={singleResult.sizeBytes}
                outputLabel="Compressed Image Preview"
                downloadFilename={getDownloadFilename(singleFile?.name || 'image', 'compressed', ext)}
                isProcessing={isProcessing}
                onReset={handleReset}
                targetMaxKb={mode === 'target-kb' ? targetKb : undefined}
              />
            )}

            {sourceFiles.length > 1 && (
              <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E2E8F0]">
                  <div>
                    <h3 className="font-display text-base font-semibold text-[#172033]">
                      Batch Compressed Files ({sourceFiles.length})
                    </h3>
                    <p className="text-xs text-slate-500">
                      {isProcessing ? 'Compressing files locally…' : 'Ready for individual or ZIP download.'}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-3 py-2 text-xs font-medium text-slate-700 border border-[#E2E8F0] rounded-lg hover:bg-slate-50"
                    >
                      Clear All
                    </button>
                    {zipInfo && (
                      <a
                        href={zipInfo.url}
                        download="examready-compressed-images.zip"
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#155EEF] hover:bg-[#1149C7] rounded-lg transition-colors"
                      >
                        <Archive className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Download ZIP ({formatFileSize(zipInfo.sizeBytes)})</span>
                      </a>
                    )}
                  </div>
                </div>

                <div className="space-y-2.5">
                  {batchResults.map((item, idx) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={item.result.url}
                          alt={item.downloadName}
                          className="w-11 h-11 object-cover rounded border border-[#E2E8F0] bg-white shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-[#172033] truncate">{item.downloadName}</p>
                          <p className="text-xs text-slate-500 font-mono tabular-nums">
                            {formatFileSize(item.file.size)} &rarr;{' '}
                            <span className="font-semibold text-[#155EEF]">
                              {formatFileSize(item.result.sizeBytes)}
                            </span>{' '}
                            ({item.result.width}×{item.result.height})
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <a
                          href={item.result.url}
                          download={item.downloadName}
                          aria-label={`Download ${item.downloadName}`}
                          className="p-2 rounded-lg border border-[#E2E8F0] bg-white text-[#155EEF] hover:bg-slate-50"
                        >
                          <Download className="w-4 h-4" />
                        </a>
                        <button
                          type="button"
                          onClick={() =>
                            setSourceFiles((prev) => prev.filter((_, i) => i !== idx))
                          }
                          aria-label={`Remove ${item.file.name}`}
                          className="p-2 rounded-lg border border-[#E2E8F0] bg-white text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
