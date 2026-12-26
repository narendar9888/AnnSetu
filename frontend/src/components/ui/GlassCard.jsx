import { motion } from 'framer-motion';
import { cn } from '@/utils/formatters';

const variantsMap = {
  default: 'glass-panel',
  strong: 'glass-panel-strong',
  mint: 'glass-mint',
  forest: 'glass-forest text-white',
};

export function GlassCard({
  children,
  variant = 'default',
  className = '',
  hover = false,
  animate = false,
  ...props
}) {
  const baseClass = cn(
    'rounded-2xl transition-colors duration-200',
    variantsMap[variant] || variantsMap.default,
    hover && 'hover:border-[#16A34A]/25 hover:bg-white/85',
    className
  );

  if (animate) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className={baseClass}
        {...props}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div className={baseClass} {...props}>
      {children}
    </div>
  );
}
