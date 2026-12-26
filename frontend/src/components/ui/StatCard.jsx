import { GlassCard } from './GlassCard';
import { cn } from '@/utils/formatters';

export function StatCard({
  label,
  value,
  comparison,
  trendPositive = true,
  icon: Icon,
  highlight = false,
  className = '',
}) {
  return (
    <GlassCard
      variant={highlight ? 'forest' : 'default'}
      className={cn('p-5 flex flex-col justify-between gap-3', className)}
    >
      <div className="flex items-center justify-between gap-3">
        <span
          className={cn(
            'text-xs font-medium',
            highlight ? 'text-[#DCFCE7]/80' : 'text-slate-600'
          )}
        >
          {label}
        </span>
        {Icon && (
          <span
            className={cn(
              'flex h-8 w-8 items-center justify-center rounded-xl border',
              highlight
                ? 'bg-white/10 border-white/15 text-[#DCFCE7]'
                : 'bg-[#DCFCE7]/60 border-[#16A34A]/15 text-[#14532D]'
            )}
          >
            <Icon className="h-4 w-4" strokeWidth={1.6} />
          </span>
        )}
      </div>

      <div className="flex items-baseline justify-between gap-2">
        <p
          className={cn(
            'text-2xl sm:text-[28px] font-semibold tracking-tight tabular-nums',
            highlight ? 'text-white' : 'text-[#14532D]'
          )}
        >
          {value}
        </p>
      </div>

      {comparison && (
        <p
          className={cn(
            'text-xs tabular-nums',
            highlight
              ? 'text-[#BBF7D0]'
              : trendPositive
                ? 'text-[#15803D]'
                : 'text-amber-700'
          )}
        >
          {comparison}
        </p>
      )}
    </GlassCard>
  );
}
