import { CheckCircle2, Download, RotateCcw } from 'lucide-react';
import { formatFileSize } from '../utils/validation';

interface ImagePreviewProps {
  originalUrl?: string;
  originalWidth?: number;
  originalHeight?: number;
  originalSizeBytes?: number;
  processedUrl: string;
  processedWidth: number;
  processedHeight: number;
  processedSizeBytes: number;
  outputLabel?: string;
  downloadFilename: string;
  isProcessing?: boolean;
  onReset?: () => void;
  targetMaxKb?: number;
}

export function ImagePreview({
  originalUrl,
  originalWidth,
  originalHeight,
  originalSizeBytes,
  processedUrl,
  processedWidth,
  processedHeight,
  processedSizeBytes,
  outputLabel = 'Processed Output',
  downloadFilename,
  isProcessing = false,
  onReset,
  targetMaxKb,
}: ImagePreviewProps) {
  const processedKb = processedSizeBytes / 1024;
  const withinTarget = targetMaxKb ? processedKb <= targetMaxKb + 0.05 : true;

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-xl p-5 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E2E8F0]">
        <div>
          <h3 className="font-display text-base font-semibold text-[#172033]">
            {outputLabel}
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Inspect clarity, pixel dimensions, and final file size before downloading.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium">
          <CheckCircle2
            className={`w-4 h-4 ${withinTarget ? 'text-emerald-600' : 'text-amber-600'}`}
            aria-hidden="true"
          />
          <span className={withinTarget ? 'text-emerald-700' : 'text-amber-700'}>
            {withinTarget
              ? 'Ready to download'
              : `Above ${targetMaxKb} KB target — try slightly smaller dimensions`}
          </span>
        </div>
      </div>

      <div className={`grid gap-4 ${originalUrl ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'}`}>
        {originalUrl && (
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span className="font-medium text-slate-700">Original</span>
              <span className="font-mono tabular-nums">
                {originalWidth} × {originalHeight} px
                {originalSizeBytes ? ` · ${formatFileSize(originalSizeBytes)}` : ''}
              </span>
            </div>
            <div className="aspect-[4/3] bg-slate-100 border border-[#E2E8F0] rounded-lg overflow-hidden flex items-center justify-center p-2">
              <img
                src={originalUrl}
                alt="Original uploaded preview"
                className="max-w-full max-h-full object-contain"
              />
            </div>
          </div>
        )}

        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="font-medium text-[#172033]">Processed Result</span>
            <span className="font-mono tabular-nums font-medium text-[#155EEF]">
              {processedWidth} × {processedHeight} px · {formatFileSize(processedSizeBytes)}
            </span>
          </div>
          <div className="aspect-[4/3] bg-[linear-gradient(45deg,#f1f5f9_25%,transparent_25%),linear-gradient(-45deg,#f1f5f9_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#f1f5f9_75%),linear-gradient(-45deg,transparent_75%,#f1f5f9_75%)] bg-[length:16px_16px] bg-[position:0_0,0_8px,8px_-8px,-8px_0] bg-white border border-[#E2E8F0] rounded-lg overflow-hidden flex items-center justify-center p-2 relative">
            {isProcessing ? (
              <span className="text-sm font-medium text-slate-600">Processing locally…</span>
            ) : (
              <img
                src={processedUrl}
                alt="Processed output preview"
                className="max-w-full max-h-full object-contain shadow-xs"
              />
            )}
          </div>
        </div>
      </div>

      {/* Output Summary & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-slate-600">
          <div>
            Dimensions:{' '}
            <span className="font-mono tabular-nums font-semibold text-[#172033]">
              {processedWidth} × {processedHeight} px
            </span>
          </div>
          <div>
            Final Size:{' '}
            <span className="font-mono tabular-nums font-semibold text-[#155EEF]">
              {formatFileSize(processedSizeBytes)}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {onReset && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-[#172033] bg-white border border-[#E2E8F0] hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Upload Another</span>
            </button>
          )}
          <a
            href={processedUrl}
            download={downloadFilename}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#155EEF] hover:bg-[#1149C7] rounded-lg transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#155EEF]"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Download File</span>
          </a>
        </div>
      </div>
    </div>
  );
}
