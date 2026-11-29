import { useRef, useState } from 'react';
import { AlertCircle, ImagePlus, Lock } from 'lucide-react';
import { ACCEPTED_IMAGE_TYPES, MAX_FILE_SIZE_BYTES, validateImageFile } from '../utils/validation';

interface ImageUploaderProps {
  onFilesSelected: (files: File[]) => void;
  multiple?: boolean;
  accept?: string;
  allowedMimeTypes?: string[];
  label?: string;
  helperText?: string;
  compact?: boolean;
}

export function ImageUploader({
  onFilesSelected,
  multiple = false,
  accept = 'image/jpeg,image/jpg,image/png,image/webp',
  allowedMimeTypes = ACCEPTED_IMAGE_TYPES,
  label = 'Upload your image',
  helperText = 'Supports JPG, JPEG, PNG, and WebP up to 25 MB. Processed locally in your browser.',
  compact = false,
}: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleFileList = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setErrorMsg(null);

    const validFiles: File[] = [];
    for (let i = 0; i < fileList.length; i++) {
      const file = fileList[i];
      const check = validateImageFile(file, allowedMimeTypes, MAX_FILE_SIZE_BYTES);
      if (!check.valid) {
        setErrorMsg(check.error || 'Unsupported file.');
        return;
      }
      validFiles.push(file);
      if (!multiple) break;
    }

    if (validFiles.length > 0) {
      onFilesSelected(validFiles);
    }
  };

  return (
    <div className="space-y-3">
      <div
        role="button"
        tabIndex={0}
        aria-label={label}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={() => setDragActive(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragActive(false);
          handleFileList(e.dataTransfer.files);
        }}
        className={`relative border-2 border-dashed rounded-xl transition-colors duration-150 cursor-pointer text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#155EEF] ${
          compact ? 'px-5 py-6' : 'px-6 py-10 sm:py-12'
        } ${
          dragActive
            ? 'border-[#155EEF] bg-[#155EEF]/5'
            : 'border-slate-300 bg-[#F8FAFC] hover:border-[#155EEF]/60 hover:bg-slate-50'
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          className="sr-only"
          onChange={(e) => {
            handleFileList(e.target.files);
            e.target.value = '';
          }}
        />

        <div className="flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-[#155EEF]/10 text-[#155EEF] flex items-center justify-center">
            <ImagePlus className="w-6 h-6" aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <p className="font-display font-semibold text-base text-[#172033]">
              {label}
            </p>
            <p className="text-sm text-slate-600">
              Drag and drop {multiple ? 'images' : 'an image'} here, or{' '}
              <span className="text-[#155EEF] font-medium underline underline-offset-2">
                browse from device
              </span>
            </p>
          </div>
          <p className="text-xs text-slate-500 max-w-md">{helperText}</p>
          <div className="inline-flex items-center gap-1.5 text-xs text-slate-500 pt-1">
            <Lock className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
            <span>Files stay on your device — zero server upload</span>
          </div>
        </div>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="flex items-start gap-2.5 p-3.5 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800"
        >
          <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{errorMsg}</span>
        </div>
      )}
    </div>
  );
}
