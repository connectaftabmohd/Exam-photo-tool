import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  CalendarCheck,
  Check,
  FileText,
  Image,
  PenTool,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { POPULAR_TOOLS, TOOLS } from '../data/tools';
import { HOMEPAGE_FAQS } from '../data/faq';
import { BLOG_POSTS } from '../data/blogPosts';
import { SEO } from '../components/SEO';
import { ToolCard } from '../components/ToolCard';
import { AdPlaceholder } from '../components/AdPlaceholder';
import { FAQ } from '../components/FAQ';

const CATEGORY_CARDS = [
  {
    title: 'Exam Photo Tools',
    desc: 'Configurable presets for SSC, UPSC, UP Police, UPSSSC, NEET, and JEE.',
    to: '/exam-tools',
    count: '7 tools',
    icon: ShieldCheck,
  },
  {
    title: 'Signature Tools',
    desc: 'Crop, resize, darken ink strokes, and turn grey paper scans pure white.',
    to: '/signature-tools',
    count: '3 tools',
    icon: PenTool,
  },
  {
    title: 'Image Tools',
    desc: 'Passport photo sheets, KB compressors (20/50/100 KB), cropper, and background changer.',
    to: '/photo-tools',
    count: '9 tools',
    icon: Image,
  },
  {
    title: 'PDF & Conversion Tools',
    desc: 'Merge mark sheets and certificates into A4 PDFs or convert PNG to true JPG.',
    to: '/pdf-tools',
    count: '2 tools',
    icon: FileText,
  },
  {
    title: 'Utility Tools',
    desc: 'Calculate exact age on any exam cut-off date with eligibility relaxation checks.',
    to: '/age-calculator',
    count: '1 tool',
    icon: CalendarCheck,
  },
];

const WHY_CHOOSE = [
  {
    title: '100% Free Basic Tools',
    desc: 'Resize photos, clean signatures, and build A4 PDFs with zero paywalls or watermarks.',
  },
  {
    title: 'No Registration Required',
    desc: 'Open any tool and download your prepared file immediately without creating an account.',
  },
  {
    title: 'Browser-Based Processing',
    desc: 'All resizing, cropping, compression, and PDF generation runs locally via the Canvas API and pdf-lib.',
  },
  {
    title: 'No Image Upload to Our Server',
    desc: 'Your photographs, signatures, and identity scans remain on your device during processing.',
  },
  {
    title: 'Easy-to-Use Interface',
    desc: 'Clear pixel and KB presets alongside full manual controls for custom exam notices.',
  },
  {
    title: 'Mobile-Friendly Experience',
    desc: 'Works smoothly on Android phones, tablets, and desktop browsers with touch-friendly controls.',
  },
];

const HOW_IT_WORKS = [
  { num: '01', title: 'Select your tool', desc: 'Pick an exam preset like SSC or a utility like Photo to 20KB.' },
  { num: '02', title: 'Upload your image', desc: 'Drop your JPG, PNG, or WebP file directly from phone or desktop.' },
  { num: '03', title: 'Adjust dimensions & KB', desc: 'Crop, zoom, or enter exact pixel width, height, and target KB.' },
  { num: '04', title: 'Preview the result', desc: 'Verify visual clarity, final dimensions, and exact file size.' },
  { num: '05', title: 'Download your document', desc: 'Save the ready-to-upload file directly to your device.' },
];

export function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const navigate = useNavigate();

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return TOOLS.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.shortDesc.toLowerCase().includes(q) ||
        t.categoryLabel.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchResults.length > 0) {
      navigate(searchResults[0].slug);
    } else if (searchQuery.trim()) {
      navigate(`/all-tools?q=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate('/all-tools');
    }
  };

  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://examreadytools.netlify.app';
  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'ExamReady Tools',
      url: origin,
      logo: `${origin}/favicon.svg`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'ExamReady Tools',
      url: origin,
      potentialAction: {
        '@type': 'SearchAction',
        target: `${origin}/all-tools?q={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: HOMEPAGE_FAQS.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    },
  ];

  return (
    <div className="space-y-14 pb-8">
      <SEO
        title="ExamReady Tools – Free Online Photo, Signature & Exam Form Tools"
        description="Resize, compress and prepare your documents for SSC, UPSC, UP Police, UPSSSC, NEET and other competitive examinations. Fast, free and secure."
        canonicalPath="/"
        structuredData={structuredData}
      />

      {/* Hero Section */}
      <section className="bg-white border-b border-[#E2E8F0]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <div className="space-y-3">
                <p className="text-xs sm:text-sm font-medium text-[#155EEF]">
                  ExamReady Tools · Browser-Based Document Preparation
                </p>
                <h1 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-bold text-[#172033] tracking-tight leading-[1.12] text-balance">
                  Free Online Photo, Signature &amp; Exam Form Tools
                </h1>
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                  Resize, compress and prepare your documents for SSC, UPSC, UP Police, UPSSSC, NEET and other competitive examinations. Fast, free and secure.
                </p>
              </div>

              {/* Search Tools Input */}
              <div className="relative max-w-xl">
                <form onSubmit={handleSearchSubmit} className="relative">
                  <Search
                    className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search tools (e.g., SSC photo, 20KB, signature, JPG to PDF, age)..."
                    aria-label="Search exam document tools"
                    className="w-full pl-10 pr-24 py-3 text-sm bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-[#172033] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#155EEF]"
                  />
                  <button
                    type="submit"
                    className="absolute right-1.5 top-1.5 bottom-1.5 px-3.5 text-xs font-medium text-white bg-[#155EEF] hover:bg-[#1149C7] rounded-lg transition-colors"
                  >
                    Find Tool
                  </button>
                </form>

                {searchResults.length > 0 && (
                  <div className="absolute left-0 right-0 mt-1.5 bg-white border border-[#E2E8F0] rounded-xl shadow-lg z-30 divide-y divide-slate-100 overflow-hidden">
                    {searchResults.map((tool) => (
                      <Link
                        key={tool.id}
                        to={tool.slug}
                        className="flex items-center justify-between px-4 py-2.5 hover:bg-slate-50 transition-colors"
                      >
                        <div>
                          <p className="text-sm font-medium text-[#172033]">{tool.name}</p>
                          <p className="text-xs text-slate-500">{tool.categoryLabel}</p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#155EEF]" aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to="/all-tools"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#155EEF] hover:bg-[#1149C7] rounded-xl transition-colors whitespace-nowrap"
                >
                  <span>Explore All Tools</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/ssc-photo-resizer"
                  className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-[#172033] bg-white border border-[#E2E8F0] hover:bg-slate-50 rounded-xl transition-colors whitespace-nowrap"
                >
                  Resize Your Photo
                </Link>
              </div>
            </div>

            {/* Hero Visual */}
            <div className="lg:col-span-5 flex">
              <div className="w-full rounded-2xl border border-[#E2E8F0] overflow-hidden bg-slate-100 min-h-[240px] lg:h-full">
                {!heroImgFailed ? (
                  <img
                    src="/src/assets/images/hero_exam_documents_1795949506588.jpg"
                    alt="Aligned passport photographs, exam admit card, ruler, and pen on a bright desk"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full p-8 flex flex-col items-center justify-center text-center bg-gradient-to-br from-slate-100 to-blue-50">
                    <FileText className="w-10 h-10 text-[#155EEF] mb-3" />
                    <p className="font-display font-semibold text-[#172033]">
                      Prepare Your Exam Documents in Seconds
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-14">
        {/* Reserved Ad Space Below Hero */}
        <AdPlaceholder slotName="homepage-below-hero" variant="leaderboard" />

        {/* Popular Tools (6) */}
        <section className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#172033] tracking-tight">
                Popular Exam &amp; Photo Tools
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Most used utilities by SSC, UPSC, UP Police, and NEET applicants.
              </p>
            </div>
            <Link
              to="/all-tools"
              className="text-sm font-medium text-[#155EEF] hover:underline whitespace-nowrap"
            >
              Browse all 20 tools &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {POPULAR_TOOLS.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </section>

        {/* Tool Categories */}
        <section className="space-y-5">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#172033] tracking-tight">
              Browse by Category
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Jump directly to exam presets, signature cleaners, PDF converters, or age eligibility calculators.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CATEGORY_CARDS.map((cat) => {
              const Icon = cat.icon;
              return (
                <Link
                  key={cat.title}
                  to={cat.to}
                  className="group bg-white border border-[#E2E8F0] rounded-xl p-5 hover:border-[#155EEF]/50 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <div className="w-10 h-10 rounded-lg bg-[#38BDF8]/15 text-[#155EEF] flex items-center justify-center">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span className="text-xs font-mono tabular-nums text-slate-500">
                        {cat.count}
                      </span>
                    </div>
                    <h3 className="font-display text-base font-semibold text-[#172033] group-hover:text-[#155EEF] transition-colors mb-1">
                      {cat.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{cat.desc}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#172033] tracking-tight">
              Built for Privacy, Speed &amp; Exam Accuracy
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-1.5">
              Prepare sensitive photographs and mark sheets without uploading personal files to third-party servers.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE.map((item) => (
              <div key={item.title} className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#155EEF] shrink-0" aria-hidden="true" />
                  <h3 className="font-display text-sm sm:text-base font-semibold text-[#172033]">
                    {item.title}
                  </h3>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed pl-6">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* How It Works */}
        <section className="space-y-5">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#172033] tracking-tight">
              How It Works
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Prepare your document in five simple steps directly inside your browser.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {HOW_IT_WORKS.map((step) => (
              <div
                key={step.num}
                className="bg-white border border-[#E2E8F0] rounded-xl p-4 space-y-2"
              >
                <span className="font-mono tabular-nums text-xs font-semibold text-[#155EEF]">
                  {step.num}.
                </span>
                <h3 className="font-display text-sm font-semibold text-[#172033]">
                  {step.title}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Featured Blog Guides */}
        <section className="space-y-5">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#172033] tracking-tight">
                Exam Document Guides
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Practical walkthroughs for photo sizing, signature scanning, and PDF merging.
              </p>
            </div>
            <Link to="/blog" className="text-sm font-medium text-[#155EEF] hover:underline whitespace-nowrap">
              Read all articles &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {BLOG_POSTS.slice(0, 3).map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="group bg-white border border-[#E2E8F0] rounded-xl overflow-hidden hover:border-[#155EEF]/50 transition-colors flex flex-col"
              >
                <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
                  <img
                    src={post.coverImage}
                    alt={post.coverAlt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <p className="text-xs text-slate-500 mb-1.5">
                      {post.category} · {post.readTime}
                    </p>
                    <h3 className="font-display text-base font-semibold text-[#172033] group-hover:text-[#155EEF] transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-sm text-slate-600 mt-1.5 line-clamp-2">{post.excerpt}</p>
                  </div>
                  <span className="text-xs font-medium text-[#155EEF]">Read guide &rarr;</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <FAQ items={HOMEPAGE_FAQS} title="Frequently Asked Questions" />
      </div>
    </div>
  );
}
