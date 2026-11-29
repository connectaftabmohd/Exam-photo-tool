interface AdPlaceholderProps {
  slotName: string;
  variant?: 'leaderboard' | 'rectangle' | 'inline';
  className?: string;
}

/**
 * Reserved Google AdSense placement container.
 * Does not load ads or render fake advertisements initially.
 */
export function AdPlaceholder({
  slotName,
  variant = 'leaderboard',
  className = '',
}: AdPlaceholderProps) {
  const heightClass =
    variant === 'rectangle'
      ? 'min-h-[250px]'
      : variant === 'inline'
      ? 'min-h-[100px]'
      : 'min-h-[90px]';

  return (
    <aside
      aria-label={`Reserved ad placement: ${slotName}`}
      data-ad-slot={slotName}
      className={`w-full ${heightClass} rounded-xl border border-dashed border-[#E2E8F0] bg-slate-50/70 flex items-center justify-center px-4 py-3 text-center ${className}`}
    >
      <span className="text-xs text-slate-400 select-none">
        Reserved Advertisement Space
      </span>
    </aside>
  );
}
