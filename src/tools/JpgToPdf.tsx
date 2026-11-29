import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUp, Download, FileText, Plus, Trash2 } from 'lucide-react';
import { ImageUploader } from '../components/ImageUploader';
import { fileToDataOrObjectUrl } from '../utils/imageProcessing';
import { generatePdfFromImages, PdfBuildResult, PdfImageItem } from '../utils/pdfProcessing';
import { formatFileSize, validateImageFile } from '../utils/validation';

export function JpgToPdf() {
  const [items, setItems] = useState<PdfImageItem[]>([]);
  const [pageSize, setPageSize] = useState<'a4' | 'letter' | 'fit'>('a4');
  const [orientation, setOrientation] = useState<'portrait' | 'landscape' | 'auto'>('auto');
  const [marginPt, setMarginPt] = useState<number>(24);
  const [jpegQuality, setJpegQuality] = useState<number>(0.85);

  const [isBuilding, setIsBuilding] = useState(false);
  const [pdfResult, setPdfResult] = useState<PdfBuildResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const addMoreRef = useRef<HTMLInputElement>(null);
  const pdfUrlRef = useRef<string | null>(null);
  const itemUrlsRef = useRef<string[]>([]);

  useEffect(() => {
    return () => {
      itemUrlsRef.current.forEach((u) => URL.revokeObjectURL(u));
      if (pdfUrlRef.current) URL.revokeObjectURL(pdfUrlRef.current);
    };
  }, []);

  const addFiles = async (files: File[]) => {
    setErrorMsg(null);
    const added: PdfImageItem[] = [];
    for (const file of files) {
      const check = validateImageFile(file);
      if (!check.valid) {
        setErrorMsg(check.error || 'Invalid image skipped.');
        continue;
      }
      try {
        const { url, width, height } = await fileToDataOrObjectUrl(file);
        itemUrlsRef.current.push(url);
        added.push({
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          file,
          previewUrl: url,
          name: file.name,
          width,
          height,
        });
      } catch {
        setErrorMsg(`Could not decode ${file.name}.`);
      }
    }
    if (added.length > 0) {
      setItems((prev) => [...prev, ...added]);
      setPdfResult(null);
    }
  };

  const moveItem = (index: number, delta: -1 | 1) => {
    setItems((prev) => {
      const target = index + delta;
      if (target < 0 || target >= prev.length) return prev;
      const copy = [...prev];
      const [moved] = copy.splice(index, 1);
      copy.splice(target, 0, moved);
      return copy;
    });
    setPdfResult(null);
  };

  const removeItem = (index: number) => {
    setItems((prev) => {
      const copy = [...prev];
      const [removed] = copy.splice(index, 1);
      if (removed) URL.revokeObjectURL(removed.previewUrl);
      return copy;
    });
    setPdfResult(null);
  };

  const handleGeneratePdf = async () => {
    setErrorMsg(null);
    setIsBuilding(true);
    try {
      const res = await generatePdfFromImages(items, {
        pageSize,
        orientation,
        marginPt,
        jpegQuality,
      });
      if (pdfUrlRef.current) URL.revokeObjectURL(pdfUrlRef.current);
      pdfUrlRef.current = res.url;
      setPdfResult(res);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'PDF generation failed.');
    } finally {
      setIsBuilding(false);
    }
  };

  return (
    <div className="space-y-6">
      {items.length === 0 ? (
        <ImageUploader
          multiple
          onFilesSelected={addFiles}
          label="Upload JPG or PNG Document Scans"
          helperText="Select one or multiple images to arrange and merge into an A4 or Letter PDF."
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Page Sequence List */}
          <div className="lg:col-span-7 bg-white border border-[#E2E8F0] rounded-xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E2E8F0]">
              <div>
                <h2 className="font-display text-base font-semibold text-[#172033]">
                  Document Pages ({items.length})
                </h2>
                <p className="text-xs text-slate-500">
                  Arrange pages in the exact order they should appear inside the PDF.
                </p>
              </div>
              <div>
                <input
                  ref={addMoreRef}
                  type="file"
                  multiple
                  accept="image/jpeg,image/jpg,image/png,image/webp"
                  className="sr-only"
                  onChange={(e) => {
                    if (e.target.files) addFiles(Array.from(e.target.files));
                    e.target.value = '';
                  }}
                />
                <button
                  type="button"
                  onClick={() => addMoreRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#155EEF] bg-[#155EEF]/8 hover:bg-[#155EEF]/15 rounded-lg transition-colors"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  <span>Add More Images</span>
                </button>
              </div>
            </div>

            <div className="space-y-2.5 max-h-[460px] overflow-y-auto pr-1">
              {items.map((item, idx) => (
                <div
                  key={item.id}
                  className="flex items-center gap-3 p-2.5 border border-[#E2E8F0] rounded-lg bg-[#F8FAFC]"
                >
                  <span className="w-7 h-7 rounded-md bg-white border border-[#E2E8F0] flex items-center justify-center text-xs font-mono tabular-nums font-semibold text-[#172033] shrink-0">
                    {idx + 1}
                  </span>
                  <img
                    src={item.previewUrl}
                    alt={item.name}
                    className="w-12 h-14 object-cover rounded border border-[#E2E8F0] bg-white shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-[#172033] truncate">{item.name}</p>
                    <p className="text-xs text-slate-500 font-mono tabular-nums">
                      {item.width} × {item.height} px · {formatFileSize(item.file.size)}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => moveItem(idx, -1)}
                      aria-label={`Move page ${idx + 1} up`}
                      className="p-1.5 rounded-md border border-[#E2E8F0] bg-white text-slate-600 hover:text-[#155EEF] disabled:opacity-40"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === items.length - 1}
                      onClick={() => moveItem(idx, 1)}
                      aria-label={`Move page ${idx + 1} down`}
                      className="p-1.5 rounded-md border border-[#E2E8F0] bg-white text-slate-600 hover:text-[#155EEF] disabled:opacity-40"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => removeItem(idx)}
                      aria-label={`Remove page ${idx + 1}`}
                      className="p-1.5 rounded-md border border-[#E2E8F0] bg-white text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* PDF Options & Export */}
          <div className="lg:col-span-5 bg-white border border-[#E2E8F0] rounded-xl p-5 space-y-5">
            <h2 className="font-display text-base font-semibold text-[#172033]">
              PDF Layout Settings
            </h2>

            <div className="space-y-3">
              <div>
                <label htmlFor="pdf-size" className="block text-xs font-medium text-slate-700 mb-1">
                  Page Size
                </label>
                <select
                  id="pdf-size"
                  value={pageSize}
                  onChange={(e) => {
                    setPageSize(e.target.value as 'a4' | 'letter' | 'fit');
                    setPdfResult(null);
                  }}
                  className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg bg-white"
                >
                  <option value="a4">A4 (210 × 297 mm) — Indian Standard</option>
                  <option value="letter">US Letter (8.5 × 11 in)</option>
                  <option value="fit">Fit Page to Original Image</option>
                </select>
              </div>

              {pageSize !== 'fit' && (
                <>
                  <div>
                    <label htmlFor="pdf-orient" className="block text-xs font-medium text-slate-700 mb-1">
                      Orientation
                    </label>
                    <select
                      id="pdf-orient"
                      value={orientation}
                      onChange={(e) => {
                        setOrientation(e.target.value as 'portrait' | 'landscape' | 'auto');
                        setPdfResult(null);
                      }}
                      className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg bg-white"
                    >
                      <option value="auto">Auto (Match each image orientation)</option>
                      <option value="portrait">Portrait (Vertical)</option>
                      <option value="landscape">Landscape (Horizontal)</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="pdf-margin" className="block text-xs font-medium text-slate-700 mb-1">
                      Page Margin
                    </label>
                    <select
                      id="pdf-margin"
                      value={marginPt}
                      onChange={(e) => {
                        setMarginPt(parseInt(e.target.value, 10));
                        setPdfResult(null);
                      }}
                      className="w-full px-3 py-2 text-sm border border-[#E2E8F0] rounded-lg bg-white"
                    >
                      <option value={0}>No Margin (Full Bleed)</option>
                      <option value={18}>Small Margin</option>
                      <option value={24}>Standard Margin (Recommended)</option>
                      <option value={40}>Wide Margin</option>
                    </select>
                  </div>
                </>
              )}

              <div>
                <label htmlFor="pdf-q" className="flex justify-between text-xs font-medium text-slate-700 mb-1">
                  <span>Embedded Image Compression</span>
                  <span className="font-mono tabular-nums">{Math.round(jpegQuality * 100)}%</span>
                </label>
                <input
                  id="pdf-q"
                  type="range"
                  min={0.5}
                  max={0.95}
                  step={0.05}
                  value={jpegQuality}
                  onChange={(e) => {
                    setJpegQuality(parseFloat(e.target.value));
                    setPdfResult(null);
                  }}
                  className="w-full accent-[#155EEF]"
                />
              </div>
            </div>

            {errorMsg && (
              <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800">
                {errorMsg}
              </div>
            )}

            <button
              type="button"
              disabled={isBuilding || items.length === 0}
              onClick={handleGeneratePdf}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-white bg-[#155EEF] hover:bg-[#1149C7] rounded-lg transition-colors disabled:opacity-60"
            >
              <FileText className="w-4 h-4" aria-hidden="true" />
              <span>{isBuilding ? 'Generating PDF…' : `Generate PDF (${items.length} ${items.length === 1 ? 'Page' : 'Pages'})`}</span>
            </button>

            {pdfResult && (
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 space-y-3">
                <div className="flex items-center justify-between text-xs text-emerald-900">
                  <span className="font-semibold">PDF Ready</span>
                  <span className="font-mono tabular-nums">
                    {pdfResult.pageCount} pages · {formatFileSize(pdfResult.sizeBytes)}
                  </span>
                </div>
                <a
                  href={pdfResult.url}
                  download={`examready-documents-${pdfResult.pageCount}pages.pdf`}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download PDF</span>
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
