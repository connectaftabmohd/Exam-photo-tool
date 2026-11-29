export const ACCEPTED_IMAGE_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
export const MAX_FILE_SIZE_BYTES = 25 * 1024 * 1024; // 25 MB

export interface ValidationResult {
  valid: boolean;
  error?: string;
}

export function validateImageFile(
  file: File,
  allowedTypes: string[] = ACCEPTED_IMAGE_TYPES,
  maxBytes: number = MAX_FILE_SIZE_BYTES
): ValidationResult {
  if (!file) {
    return { valid: false, error: 'No file selected.' };
  }

  const normalizedType = file.type.toLowerCase();
  const hasValidExt = /\.(jpe?g|png|webp)$/i.test(file.name);

  if (!allowedTypes.includes(normalizedType) && !hasValidExt) {
    return {
      valid: false,
      error: 'Unsupported file format. Please upload a JPG, JPEG, PNG, or WebP image.',
    };
  }

  if (file.size === 0) {
    return { valid: false, error: 'The selected file appears to be empty.' };
  }

  if (file.size > maxBytes) {
    return {
      valid: false,
      error: `File size exceeds the ${Math.round(maxBytes / (1024 * 1024))} MB browser limit. Please select a smaller image.`,
    };
  }

  return { valid: true };
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

export function getDownloadFilename(
  originalName: string,
  suffix: string,
  extension: 'jpg' | 'jpeg' | 'png' | 'webp' | 'pdf'
): string {
  const base = originalName.replace(/\.[^/.]+$/, '').replace(/[^a-zA-Z0-9_-]+/g, '-').replace(/^-|-$/g, '') || 'document';
  return `${base}-${suffix}.${extension}`;
}
