import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { TOOLS } from '../data/tools';
import { EXAM_PRESETS } from '../data/examPresets';
import { SEO } from '../components/SEO';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ToolCard } from '../components/ToolCard';
import { AdPlaceholder } from '../components/AdPlaceholder';

export function ExamTools() {
  const examTools = TOOLS.filter((t) => t.category === 'exam');

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-10">
      <SEO
        title="Exam-Specific Photo & Signature Tools | ExamReady Tools"
        description="Configurable photo and signature resizers for SSC, UPSC, UP Police, UPSSSC, NEET UG, and JEE Main applications."
        canonicalPath="/exam-tools"
      />

      <div className="space-y-3">
        <Breadcrumbs items={[{ label: 'Exam-Specific Tools' }]} />
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#172033] tracking-tight">
          Exam-Specific Photo &amp; Signature Tools
        </h1>
        <p className="text-base text-slate-600 max-w-3xl">
          Dedicated resizers with configurable dimension and KB presets for major Indian recruitment and entrance examinations.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {examTools.map((tool) => (
          <ToolCard key={tool.id} tool={tool} />
        ))}
      </div>

      <AdPlaceholder slotName="exam-tools-mid" variant="leaderboard" />

      {/* Reference Table */}
      <section className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden">
        <div className="px-6 py-5 border-b border-[#E2E8F0]">
          <h2 className="font-display text-xl font-bold text-[#172033]">
            Configurable Preset Reference Summary
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Always verify the active recruitment notification on the official portal before final upload.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-xs font-semibold text-slate-600">
                <th className="py-3 px-4">Exam</th>
                <th className="py-3 px-4">Default Pixels</th>
                <th className="py-3 px-4">Typical KB Window</th>
                <th className="py-3 px-4">Verified</th>
                <th className="py-3 px-4">Official Portal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {Object.values(EXAM_PRESETS).map((p) => (
                <tr key={p.id} className="hover:bg-slate-50/60">
                  <td className="py-3 px-4 font-medium text-[#172033]">
                    <Link to={p.slug} className="hover:text-[#155EEF] underline-offset-2 hover:underline">
                      {p.examName}
                    </Link>
                  </td>
                  <td className="py-3 px-4 font-mono tabular-nums text-slate-700">
                    {p.widthPx} × {p.heightPx} px
                  </td>
                  <td className="py-3 px-4 font-mono tabular-nums text-slate-700">
                    {p.minKb}–{p.maxKb} KB
                  </td>
                  <td className="py-3 px-4 text-slate-500">{p.verifiedDate}</td>
                  <td className="py-3 px-4">
                    <a
                      href={p.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#155EEF] hover:underline"
                    >
                      <span>Portal</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
