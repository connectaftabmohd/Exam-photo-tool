import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Atom,
  BadgeCheck,
  CalendarCheck,
  Crop,
  Eraser,
  FileCheck2,
  FileText,
  Gauge,
  Landmark,
  Maximize2,
  Minimize2,
  Palette,
  PenTool,
  RefreshCw,
  ShieldCheck,
  Signature,
  Stethoscope,
  UserSquare2,
  Wrench,
} from 'lucide-react';
import { ToolDefinition } from '../data/tools';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  BadgeCheck,
  Landmark,
  PenTool,
  ShieldCheck,
  FileCheck2,
  Stethoscope,
  Atom,
  UserSquare2,
  Signature,
  Minimize2,
  Gauge,
  Maximize2,
  Crop,
  Palette,
  Eraser,
  FileText,
  RefreshCw,
  CalendarCheck,
};

export function ToolCard({ tool }: { tool: ToolDefinition }) {
  const Icon = ICON_MAP[tool.iconName] || Wrench;

  return (
    <Link
      to={tool.slug}
      className="group flex flex-col justify-between bg-white border border-[#E2E8F0] rounded-xl p-5 hover:border-[#155EEF]/50 hover:shadow-sm transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#155EEF]"
    >
      <div>
        <div className="flex items-center justify-between gap-3 mb-3.5">
          <div className="w-10 h-10 rounded-lg bg-[#155EEF]/8 text-[#155EEF] flex items-center justify-center shrink-0">
            <Icon className="w-5 h-5" aria-hidden="true" />
          </div>
          <span className="text-xs font-medium text-slate-500">
            {tool.categoryLabel}
          </span>
        </div>

        <h3 className="font-display text-base font-semibold text-[#172033] group-hover:text-[#155EEF] transition-colors mb-1.5">
          {tool.name}
        </h3>
        <p className="text-sm text-slate-600 leading-relaxed line-clamp-2">
          {tool.shortDesc}
        </p>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-medium text-[#155EEF]">
        <span>Open Tool</span>
        <ArrowRight
          className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </div>
    </Link>
  );
}
