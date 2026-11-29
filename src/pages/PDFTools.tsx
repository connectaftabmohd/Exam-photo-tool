import { TOOLS } from '../data/tools';
import { SEO } from '../components/SEO';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ToolCard } from '../components/ToolCard';
import { AdPlaceholder } from '../components/AdPlaceholder';

export function PDFTools() {
  const pdfAndConversionTools = TOOLS.filter(
    (t) => t.category === 'pdf' || t.id === 'image-compressor' || t.id === 'image-cropper'
  );

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      <SEO
        title="PDF & Document Conversion Tools | ExamReady Tools"
        description="Merge mark sheets and certificates into A4 PDFs, convert PNG to true JPG, and compress scans locally in your browser."
        canonicalPath="/pdf-tools"
      />

      <div className="space-y-3">
        <Breadcrumbs items={[{ label: 'PDF Tools' }]} />
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#172033] tracking-tight">
          PDF &amp; Document Tools
        </h1>
        <p className="text-base text-slate-600 max-w-3xl">
          Combine multiple scanned mark sheets and certificates into a single A4 PDF or convert PNG screenshots to JPG locally.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {pdfAndConversionTools.map((tool) => (
          <ToolCard key={tool.id} tool={tool} />
        ))}
      </div>

      <AdPlaceholder slotName="pdf-tools-bottom" variant="leaderboard" />
    </div>
  );
}
