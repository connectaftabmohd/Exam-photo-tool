import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-slate-500">
        <li>
          <Link to="/" className="hover:text-[#155EEF] transition-colors">
            Home
          </Link>
        </li>
        {items.map((item, idx) => (
          <li key={item.label + idx} className="flex items-center gap-1.5">
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
            {item.to ? (
              <Link to={item.to} className="hover:text-[#155EEF] transition-colors">
                {item.label}
              </Link>
            ) : (
              <span className="text-[#172033] font-medium" aria-current="page">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
