import { STATUS_META } from '@/constants';
import { cn } from '@/utils/formatters';

const toneClasses = {
  mint: 'bg-[#DCFCE7]/85 text-[#14532D] border-[#16A34A]/20',
  emerald: 'bg-emerald-50/90 text-emerald-800 border-emerald-600/20',
  forest: 'bg-[#14532D] text-[#DCFCE7] border-[#14532D]',
  amber: 'bg-amber-50/90 text-amber-800 border-amber-500/25',
  sky: 'bg-sky-50/90 text-sky-800 border-sky-500/25',
  rose: 'bg-rose-50/90 text-rose-800 border-rose-500/25',
  slate: 'bg-slate-100/90 text-slate-600 border-slate-300/60',
};

const dotClasses = {
  mint: 'bg-[#16A34A]',
  emerald: 'bg-emerald-600',
  forest: 'bg-[#86EFAC]',
  amber: 'bg-amber-500',
  sky: 'bg-sky-500',
  rose: 'bg-rose-500',
  slate: 'bg-slate-400',
};

export function StatusBadge({ status, label, className = '' }) {
  const meta = STATUS_META[status] || { label: label || status || 'Unknown', tone: 'slate' };
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium backdrop-blur-sm',
        toneClasses[meta.tone] || toneClasses.slate,
        className
      )}
    >
      <span className={cn('h-1.5 w-1.5 rounded-full', dotClasses[meta.tone] || dotClasses.slate)} />
      {label || meta.label}
    </span>
  );
}
