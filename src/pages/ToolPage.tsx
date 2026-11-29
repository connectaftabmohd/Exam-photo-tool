import { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle } from 'lucide-react';
import { TOOLS, TOOL_BY_SLUG, ToolDefinition } from '../data/tools';
import { SEO } from '../components/SEO';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { AdPlaceholder } from '../components/AdPlaceholder';
import { FAQ } from '../components/FAQ';
import { ToolCard } from '../components/ToolCard';

const PhotoResizer = lazy(() =>
  import('../tools/PhotoResizer').then((m) => ({ default: m.PhotoResizer }))
);
const SignatureResizer = lazy(() =>
  import('../tools/SignatureResizer').then((m) => ({ default: m.SignatureResizer }))
);
const PassportMaker = lazy(() =>
  import('../tools/PassportMaker').then((m) => ({ default: m.PassportMaker }))
);
const ImageCompressor = lazy(() =>
  import('../tools/ImageCompressor').then((m) => ({ default: m.ImageCompressor }))
);
const ImageResizer = lazy(() =>
  import('../tools/ImageResizer').then((m) => ({ default: m.ImageResizer }))
);
const ImageCropper = lazy(() =>
  import('../tools/ImageCropper').then((m) => ({ default: m.ImageCropper }))
);
const BackgroundChanger = lazy(() =>
  import('../tools/BackgroundChanger').then((m) => ({ default: m.BackgroundChanger }))
);
const SignatureCleaner = lazy(() =>
  import('../tools/SignatureCleaner').then((m) => ({ default: m.SignatureCleaner }))
);
const JpgToPdf = lazy(() =>
  import('../tools/JpgToPdf').then((m) => ({ default: m.JpgToPdf }))
);
const PngToJpg = lazy(() =>
  import('../tools/PngToJpg').then((m) => ({ default: m.PngToJpg }))
);
const AgeCalculator = lazy(() =>
  import('../tools/AgeCalculator').then((m) => ({ default: m.AgeCalculator }))
);

function getCategoryRoute(cat: ToolDefinition['category']): string {
  switch (cat) {
    case 'exam':
      return '/exam-tools';
    case 'photo':
      return '/photo-tools';
    case 'signature':
      return '/signature-tools';
    case 'pdf':
      return '/pdf-tools';
    case 'utility':
      return '/all-tools';
  }
}

export function ToolPage({ slug }: { slug: string }) {
  const tool = TOOL_BY_SLUG[slug];

  if (!tool) {
    return null;
  }

  const relatedTools = tool.relatedSlugs
    .map((s) => TOOL_BY_SLUG[s])
    .filter(Boolean)
    .slice(0, 4);

  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://examreadytools.netlify.app';

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: tool.name,
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Web Browser',
      description: tool.seoDescription,
      url: `${origin}${tool.slug}`,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'INR',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: origin },
        {
          '@type': 'ListItem',
          position: 2,
          name: tool.categoryLabel,
          item: `${origin}${getCategoryRoute(tool.category)}`,
        },
        { '@type': 'ListItem', position: 3, name: tool.name, item: `${origin}${tool.slug}` },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: tool.faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.answer,
        },
      })),
    },
  ];

  const renderToolWorkspace = () => {
    switch (tool.componentType) {
      case 'exam-photo-resizer':
        return <PhotoResizer examKey={tool.presetConfig?.examKey || tool.id} />;
      case 'signature-resizer':
        return <SignatureResizer />;
      case 'passport-maker':
        return <PassportMaker />;
      case 'image-compressor':
        return (
          <ImageCompressor
            defaultTargetKb={tool.presetConfig?.defaultTargetKb ?? 50}
            fixedTargetPreset={tool.presetConfig?.maxKb}
          />
        );
      case 'image-resizer':
        return <ImageResizer />;
      case 'image-cropper':
        return <ImageCropper />;
      case 'background-changer':
        return <BackgroundChanger />;
      case 'signature-cleaner':
        return <SignatureCleaner />;
      case 'jpg-to-pdf':
        return <JpgToPdf />;
      case 'png-to-jpg':
        return <PngToJpg />;
      case 'age-calculator':
        return <AgeCalculator />;
      default:
        return null;
    }
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-10">
      <SEO
        title={tool.seoTitle}
        description={tool.seoDescription}
        canonicalPath={tool.slug}
        structuredData={structuredData}
      />

      {/* Header & Intro */}
      <section className="space-y-3">
        <Breadcrumbs
          items={[
            { label: tool.categoryLabel, to: getCategoryRoute(tool.category) },
            { label: tool.name },
          ]}
        />
        <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#172033] tracking-tight text-balance">
          {tool.h1}
        </h1>
        <p className="text-base text-slate-600 max-w-3xl leading-relaxed">{tool.intro}</p>
      </section>

      {/* Main Working Tool Interface */}
      <section aria-label={`${tool.name} workspace`}>
        <Suspense
          fallback={
            <div className="bg-white border border-[#E2E8F0] rounded-xl p-10 text-center text-sm text-slate-500">
              Loading tool interface…
            </div>
          }
        >
          {renderToolWorkspace()}
        </Suspense>
      </section>

      {/* Reserved Ad Placement Below Tool Interface */}
      <AdPlaceholder slotName={`tool-below-interface-${tool.id}`} variant="leaderboard" />

      {/* Instructions & Specifications */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6 bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-4">
          <h2 className="font-display text-xl font-bold text-[#172033]">
            How to Use {tool.name}
          </h2>
          <ol className="space-y-3">
            {tool.steps.map((step, i) => (
              <li key={step} className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed">
                <span className="font-mono tabular-nums font-semibold text-[#155EEF] shrink-0">
                  0{i + 1}.
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="lg:col-span-6 bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-4">
          <h2 className="font-display text-xl font-bold text-[#172033]">
            Recommended Specifications
          </h2>
          <dl className="divide-y divide-[#E2E8F0]">
            {tool.specs.map((spec) => (
              <div key={spec.label} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-sm">
                <dt className="text-slate-600">{spec.label}</dt>
                <dd className="font-medium text-[#172033] font-mono tabular-nums sm:text-right">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Informational Guide Section */}
      <section className="bg-white border border-[#E2E8F0] rounded-xl p-6 sm:p-8 space-y-4">
        <h2 className="font-display text-xl sm:text-2xl font-bold text-[#172033]">
          {tool.infoTitle}
        </h2>
        <div className="space-y-3 text-sm sm:text-base text-slate-600 leading-relaxed max-w-4xl">
          {tool.infoParagraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>

      {/* Reserved Ad Placement Between Info & Related */}
      <AdPlaceholder slotName={`tool-mid-content-${tool.id}`} variant="inline" />

      {/* Related Tools */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#172033]">
            Related Document Tools
          </h2>
          <Link to="/all-tools" className="text-sm font-medium text-[#155EEF] hover:underline">
            View all {TOOLS.length} tools
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {relatedTools.map((rel) => (
            <ToolCard key={rel.id} tool={rel} />
          ))}
        </div>
      </section>

      {/* Tool-Specific FAQ */}
      <FAQ items={tool.faqs} title={`${tool.name} — Frequently Asked Questions`} />

      {/* Disclaimer about official requirements */}
      <section className="bg-slate-50 border border-[#E2E8F0] rounded-xl p-5 flex items-start gap-3 text-xs sm:text-sm text-slate-600">
        <AlertCircle className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" aria-hidden="true" />
        <p className="leading-relaxed">
          <strong className="text-[#172033]">Official Recruitment Disclaimer:</strong> ExamReady Tools is an independent document preparation utility and is not affiliated with SSC, UPSC, NTA, UPPRPB, UPSSSC, or any government body. Preset dimensions and KB windows are provided as configurable helpers based on past notifications; always confirm exact specifications in your active official application notice before uploading.
        </p>
      </section>
    </div>
  );
}
