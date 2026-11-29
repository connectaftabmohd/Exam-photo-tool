import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { TOOLS, ToolCategory } from '../data/tools';
import { SEO } from '../components/SEO';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ToolCard } from '../components/ToolCard';
import { AdPlaceholder } from '../components/AdPlaceholder';

const FILTER_TABS: { id: 'all' | ToolCategory; label: string }[] = [
  { id: 'all', label: 'All 20 Tools' },
  { id: 'exam', label: 'Exam Photo Tools' },
  { id: 'photo', label: 'Photo & Compression' },
  { id: 'signature', label: 'Signature Tools' },
  { id: 'pdf', label: 'PDF & Conversion' },
  { id: 'utility', label: 'Age Calculator' },
];

export function AllTools() {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [activeCat, setActiveCat] = useState<'all' | ToolCategory>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TOOLS.filter((t) => {
      const catMatch = activeCat === 'all' || t.category === activeCat;
      const textMatch =
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.shortDesc.toLowerCase().includes(q) ||
        t.categoryLabel.toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [query, activeCat]);

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      <SEO
        title="All 20 Exam Document Tools | ExamReady Tools"
        description="Explore all 20 free browser-based photo resizers, signature cleaners, image compressors, JPG to PDF converter, and exam age calculator."
        canonicalPath="/all-tools"
      />

      <div className="space-y-3">
        <Breadcrumbs items={[{ label: 'All Tools' }]} />
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#172033] tracking-tight">
          All 20 Exam Document Tools
        </h1>
        <p className="text-base text-slate-600 max-w-2xl">
          Search or filter our complete suite of browser-based photo, signature, PDF, and eligibility utilities.
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-1.5 p-1 bg-slate-100 rounded-xl">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveCat(tab.id)}
              className={`px-3 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap ${
                activeCat === tab.id
                  ? 'bg-white text-[#172033] shadow-xs'
                  : 'text-slate-600 hover:text-[#172033]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search
            className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter tools..."
            aria-label="Filter tools by name"
            className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#155EEF]"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-10 text-center space-y-3">
          <p className="text-base font-medium text-[#172033]">No matching tools found.</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setActiveCat('all');
            }}
            className="px-4 py-2 text-sm font-medium text-white bg-[#155EEF] rounded-lg"
          >
            Show All 20 Tools
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      )}

      <AdPlaceholder slotName="all-tools-bottom" variant="leaderboard" />
    </div>
  );
}
