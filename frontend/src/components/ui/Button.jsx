import { Loader2 } from 'lucide-react';
import { cn } from '@/utils/formatters';

const variantStyles = {
  primary:
    'bg-[#16A34A] text-white shadow-sm hover:bg-[#15803D] active:scale-[0.99] focus-visible:ring-[#16A34A]/35',
  forest:
    'bg-[#14532D] text-white shadow-sm hover:bg-[#0F3E22] active:scale-[0.99] focus-visible:ring-[#14532D]/35',
  glass:
    'bg-white/80 text-[#14532D] border border-[#14532D]/15 backdrop-blur-md hover:bg-white hover:border-[#16A34A]/35 shadow-sm',
  mint:
    'bg-[#DCFCE7]/80 text-[#14532D] border border-[#16A34A]/20 hover:bg-[#DCFCE7]',
  ghost:
    'text-slate-700 hover:bg-[#14532D]/5 hover:text-[#14532D]',
  danger:
    'bg-rose-600 text-white hover:bg-rose-700 shadow-sm focus-visible:ring-rose-500/35',
};

const sizeStyles = {
  xs: 'h-8 px-2.5 text-xs rounded-lg gap-1.5',
  sm: 'h-9 px-3.5 text-xs rounded-xl gap-1.5',
  md: 'h-10 px-4 text-sm rounded-xl gap-2',
  lg: 'h-12 px-5 text-sm rounded-xl gap-2',
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  className = '',
  type = 'button',
  ...props
}) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={cn(
        'inline-flex items-center justify-center font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 disabled:opacity-50 disabled:pointer-events-none select-none',
        variantStyles[variant] || variantStyles.primary,
        sizeStyles[size] || sizeStyles.md,
        className
      )}
      {...props}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.75} />}
      {children}
    </button>
  );
}
