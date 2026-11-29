import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { BLOG_POSTS } from '../data/blogPosts';
import { TOOL_BY_SLUG } from '../data/tools';
import { SEO } from '../components/SEO';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { AdPlaceholder } from '../components/AdPlaceholder';
import { ToolCard } from '../components/ToolCard';
import { NotFoundPage } from './StaticPages';

export function BlogList() {
  const categories = useMemo(
    () => ['All', ...Array.from(new Set(BLOG_POSTS.map((p) => p.category)))],
    []
  );
  const [selectedCat, setSelectedCat] = useState('All');

  const filtered =
    selectedCat === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === selectedCat);

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      <SEO
        title="Exam Document Preparation Blog & Guides | ExamReady Tools"
        description="Step-by-step guides on resizing SSC and UPSC photos, cleaning signature scans, compressing images to 20KB, and merging JPGs to PDF."
        canonicalPath="/blog"
      />

      <div className="space-y-3">
        <Breadcrumbs items={[{ label: 'Blog' }]} />
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#172033] tracking-tight">
          Exam Document Preparation Guides
        </h1>
        <p className="text-base text-slate-600 max-w-2xl">
          Clear, practical tutorials on preparing photographs, signatures, and PDF documents for Indian competitive exam forms.
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-1.5 p-1 bg-slate-100 rounded-xl w-fit">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCat(cat)}
            className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
              selectedCat === cat
                ? 'bg-white text-[#172033] shadow-xs'
                : 'text-slate-600 hover:text-[#172033]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((post) => (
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
            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                  <span>{post.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{post.publishedDate}</span>
                  <span aria-hidden="true">·</span>
                  <span>{post.readTime}</span>
                </div>
                <h2 className="font-display text-lg font-semibold text-[#172033] group-hover:text-[#155EEF] transition-colors">
                  {post.title}
                </h2>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">{post.excerpt}</p>
              </div>
              <span className="text-xs font-medium text-[#155EEF]">Read full article &rarr;</span>
            </div>
          </Link>
        ))}
      </div>

      <AdPlaceholder slotName="blog-listing-bottom" variant="leaderboard" />
    </div>
  );
}

export function BlogArticle() {
  const { slug } = useParams<{ slug: string }>();
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    return <NotFoundPage />;
  }

  const relatedTools = post.relatedToolSlugs
    .map((s) => TOOL_BY_SLUG[s])
    .filter(Boolean);

  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);
  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://examreadytools.netlify.app';

  const articleSchema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: post.title,
      description: post.excerpt,
      author: {
        '@type': 'Organization',
        name: post.author,
      },
      publisher: {
        '@type': 'Organization',
        name: 'ExamReady Tools',
      },
      datePublished: post.publishedDate,
      image: `${origin}${post.coverImage}`,
      mainEntityOfPage: `${origin}/blog/${post.slug}`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: origin },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${origin}/blog` },
        { '@type': 'ListItem', position: 3, name: post.title, item: `${origin}/blog/${post.slug}` },
      ],
    },
  ];

  return (
    <div className="max-w-[1000px] mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-10">
      <SEO
        title={`${post.title} | ExamReady Tools Blog`}
        description={post.excerpt}
        canonicalPath={`/blog/${post.slug}`}
        ogType="article"
        ogImage={post.coverImage}
        structuredData={articleSchema}
      />

      <article className="space-y-8">
        <div className="space-y-4">
          <Breadcrumbs items={[{ label: 'Blog', to: '/blog' }, { label: post.title }]} />
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-500">
            <span className="font-medium text-[#155EEF]">{post.category}</span>
            <span aria-hidden="true">·</span>
            <span>{post.publishedDate}</span>
            <span aria-hidden="true">·</span>
            <span>{post.readTime}</span>
            <span aria-hidden="true">·</span>
            <span>By {post.author}</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#172033] tracking-tight text-balance">
            {post.title}
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">{post.excerpt}</p>
        </div>

        <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-[#E2E8F0] bg-slate-100">
          <img
            src={post.coverImage}
            alt={post.coverAlt}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 sm:p-8 space-y-8">
          {post.sections.map((sec, idx) => (
            <div key={sec.heading} className="space-y-4">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#172033]">
                {sec.heading}
              </h2>
              {sec.paragraphs.map((p) => (
                <p key={p} className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  {p}
                </p>
              ))}
              {sec.bullets && (
                <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-slate-700">
                  {sec.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
              {idx === 0 && (
                <div className="space-y-6 pt-2">
                  <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E2E8F0]">
                      <div>
                        <p className="text-xs font-medium text-[#155EEF]">
                          Tool Configuration Preview · {post.featuredToolConfig.toolName}
                        </p>
                        <p className="font-display text-base font-semibold text-[#172033]">
                          {post.featuredToolConfig.presetLabel}
                        </p>
                      </div>
                      <Link
                        to={post.featuredToolSlug}
                        className="inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-white bg-[#155EEF] hover:bg-[#1149C7] rounded-lg transition-colors whitespace-nowrap"
                      >
                        Open {post.featuredToolConfig.toolName} &rarr;
                      </Link>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                      <div className="bg-white border border-[#E2E8F0] rounded-lg p-3">
                        <span className="text-slate-500 block">Dimensions / Ratio</span>
                        <span className="font-mono tabular-nums font-semibold text-[#172033] mt-0.5 block">
                          {post.featuredToolConfig.dimensions}
                        </span>
                      </div>
                      <div className="bg-white border border-[#E2E8F0] rounded-lg p-3">
                        <span className="text-slate-500 block">Target File Size</span>
                        <span className="font-mono tabular-nums font-semibold text-[#155EEF] mt-0.5 block">
                          {post.featuredToolConfig.targetSize}
                        </span>
                      </div>
                      <div className="bg-white border border-[#E2E8F0] rounded-lg p-3">
                        <span className="text-slate-500 block">Output Format</span>
                        <span className="font-mono font-semibold text-[#172033] mt-0.5 block">
                          {post.featuredToolConfig.format}
                        </span>
                      </div>
                    </div>
                  </div>
                  <AdPlaceholder slotName={`blog-in-article-${post.slug}`} variant="inline" />
                </div>
              )}
            </div>
          ))}
        </div>
      </article>

      {relatedTools.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#172033]">
            Tools Mentioned in This Guide
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {relatedTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </section>
      )}

      <section className="space-y-4 pt-4 border-t border-[#E2E8F0]">
        <h2 className="font-display text-xl font-bold text-[#172033]">Related Articles</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {relatedPosts.map((rp) => (
            <Link
              key={rp.slug}
              to={`/blog/${rp.slug}`}
              className="bg-white border border-[#E2E8F0] rounded-xl p-4 hover:border-[#155EEF]/50 transition-colors"
            >
              <p className="text-xs text-slate-500 mb-1">
                {rp.category} · {rp.readTime}
              </p>
              <h3 className="font-display text-sm font-semibold text-[#172033] hover:text-[#155EEF]">
                {rp.title}
              </h3>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
