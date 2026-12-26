import { AlertCircle, Inbox, Lock, RefreshCw } from 'lucide-react';
import { GlassCard } from './GlassCard';
import { Button } from './Button';

export function LoadingSkeleton({ rows = 3, className = '' }) {
  return (
    <div className={`space-y-3 ${className}`}>
      {Array.from({ length: rows }).map((_, i) => (
        <div
          key={i}
          className="glass-panel rounded-2xl p-5 flex items-center justify-between gap-4"
        >
          <div className="space-y-2.5 flex-1">
            <div className="h-4 w-1/3 rounded-lg bg-[#14532D]/10 animate-pulse" />
            <div className="h-3 w-2/3 rounded-lg bg-[#14532D]/5 animate-pulse" />
          </div>
          <div className="h-8 w-24 rounded-xl bg-[#14532D]/10 animate-pulse" />
        </div>
      ))}
    </div>
  );
}

export function EmptyState({
  icon: Icon = Inbox,
  title = 'Nothing here yet',
  description = 'Records matching your current view will appear here.',
  action,
}) {
  return (
    <GlassCard className="p-10 text-center flex flex-col items-center justify-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#DCFCE7]/80 text-[#14532D] border border-[#16A34A]/15 mb-4">
        <Icon className="h-5 w-5" strokeWidth={1.6} />
      </div>
      <h4 className="text-base font-semibold text-[#14532D]">{title}</h4>
      <p className="mt-1.5 max-w-md text-sm text-slate-600">{description}</p>
      {action && <div className="mt-5">{action}</div>}
    </GlassCard>
  );
}

export function ErrorState({
  title = 'Unable to load data',
  description = 'A connection issue interrupted the request. Please retry.',
  onRetry,
}) {
  return (
    <GlassCard className="p-8 text-center flex flex-col items-center justify-center border-rose-500/20">
      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-rose-50 text-rose-600 border border-rose-200 mb-3">
        <AlertCircle className="h-5 w-5" strokeWidth={1.6} />
      </div>
      <h4 className="text-base font-semibold text-slate-900">{title}</h4>
      <p className="mt-1 max-w-md text-sm text-slate-600">{description}</p>
      {onRetry && (
        <Button variant="glass" size="sm" onClick={onRetry} className="mt-4">
          <RefreshCw className="h-3.5 w-3.5" strokeWidth={1.75} />
          Retry
        </Button>
      )}
    </GlassCard>
  );
}

export function PermissionDeniedState({
  title = 'Access restricted',
  description = 'Your current role does not have permission to view this resource.',
  action,
}) {
  return (
    <GlassCard className="p-10 text-center flex flex-col items-center justify-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-700 border border-amber-200 mb-4">
        <Lock className="h-5 w-5" strokeWidth={1.6} />
      </div>
      <h4 className="text-base font-semibold text-[#14532D]">{title}</h4>
      <p className="mt-1.5 max-w-md text-sm text-slate-600">{description}</p>
      {action && <div className="mt-5">{action}</div>}
    </GlassCard>
  );
}
