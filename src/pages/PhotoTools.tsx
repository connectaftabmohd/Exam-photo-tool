import { TOOLS } from '../data/tools';
import { SEO } from '../components/SEO';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ToolCard } from '../components/ToolCard';
import { AdPlaceholder } from '../components/AdPlaceholder';

interface PhotoToolsProps {
  mode?: 'photo' | 'signature' | 'conversion';
}

export function PhotoTools({ mode = 'photo' }: PhotoToolsProps) {
  const config =
    mode === 'signature'
      ? {
          title: 'Signature Tools – Resize & Clean Signatures Online | ExamReady Tools',
          description:
            'Crop, resize, darken ink, and remove grey paper shadows from scanned signatures for UPSC, SSC, UP Police, and Banking applications.',
          canonical: '/signature-tools',
          heading: 'Signature Tools',
          intro:
            'Prepare crisp handwritten signatures on pure white backgrounds within exact pixel and KB limits.',
          tools: TOOLS.filter(
            (t) =>
              t.category === 'signature' ||
              t.id === 'upsc-signature-resizer' ||
              t.id === 'photo-to-20kb'
          ),
        }
      : mode === 'conversion'
      ? {
          title: 'Image Conversion Tools – PNG to JPG & JPG to PDF | ExamReady Tools',
          description:
            'Convert PNG images to genuine JPG format or combine multiple JPG scans into an A4 PDF right in your browser.',
          canonical: '/image-conversion-tools',
          heading: 'Image Conversion Tools',
          intro:
            'Convert image formats cleanly for Indian competitive exam portals without losing clarity or altering proportions.',
          tools: TOOLS.filter(
            (t) => t.id === 'png-to-jpg' || t.id === 'jpg-to-pdf' || t.id === 'image-compressor'
          ),
        }
      : {
          title: 'Photo Tools – Passport Photo, Compressor & Cropper | ExamReady Tools',
          description:
            'Browser-based passport photo maker, image compressor (20KB, 50KB, 100KB), image resizer, cropper, and background changer.',
          canonical: '/photo-tools',
          heading: 'Photo & Image Preparation Tools',
          intro:
            'Resize, crop, compress to exact KB targets, create printable passport sheets, and replace portrait backgrounds locally.',
          tools: TOOLS.filter((t) => t.category === 'photo'),
        };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      <SEO title={config.title} description={config.description} canonicalPath={config.canonical} />

      <div className="space-y-3">
        <Breadcrumbs items={[{ label: config.heading }]} />
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#172033] tracking-tight">
          {config.heading}
        </h1>
        <p className="text-base text-slate-600 max-w-3xl">{config.intro}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {config.tools.map((tool) => (
          <ToolCard key={tool.id} tool={tool} />
        ))}
      </div>

      <AdPlaceholder slotName={`category-${mode}-bottom`} variant="leaderboard" />
    </div>
  );
}
