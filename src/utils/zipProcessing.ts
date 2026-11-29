import JSZip from 'jszip';

export interface ZipEntryItem {
  filename: string;
  blob: Blob;
}

export async function createZipArchive(
  entries: ZipEntryItem[]
): Promise<{ blob: Blob; url: string; sizeBytes: number }> {
  const zip = new JSZip();
  const seenNames = new Map<string, number>();

  for (const entry of entries) {
    let name = entry.filename;
    const count = seenNames.get(name) ?? 0;
    if (count > 0) {
      const dotIdx = name.lastIndexOf('.');
      name =
        dotIdx > 0
          ? `${name.slice(0, dotIdx)}-${count + 1}${name.slice(dotIdx)}`
          : `${name}-${count + 1}`;
    }
    seenNames.set(entry.filename, count + 1);
    zip.file(name, entry.blob);
  }

  const blob = await zip.generateAsync({ type: 'blob', compression: 'DEFLATE' });
  const url = URL.createObjectURL(blob);
  return { blob, url, sizeBytes: blob.size };
}
