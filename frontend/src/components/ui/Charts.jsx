import { useState } from 'react';
import { GlassCard } from './GlassCard';
import { cn, formatNumber } from '@/utils/formatters';

export function AreaTrendChart({
  title,
  subtitle,
  data = [],
  valueKey = 'value',
  labelKey = 'label',
  unit = 'kg',
  height = 220,
}) {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  if (!data.length) return null;

  const width = 620;
  const padX = 34;
  const padY = 24;
  const maxVal = Math.max(...data.map((d) => Number(d[valueKey]) || 0), 10);
  const minVal = 0;

  const points = data.map((d, i) => {
    const x =
      data.length === 1
        ? width / 2
        : padX + (i / (data.length - 1)) * (width - padX * 2);
    const ratio = (Number(d[valueKey]) - minVal) / (maxVal - minVal || 1);
    const y = height - padY - ratio * (height - padY * 2);
    return { x, y, item: d };
  });

  const linePath = points
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(' ');
  const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${height - padY} L ${points[0].x.toFixed(1)} ${height - padY} Z`;

  return (
    <GlassCard className="p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-2 mb-4">
        <div>
          <h3 className="text-base font-semibold text-[#14532D]">{title}</h3>
          {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
        </div>
        {hoveredIdx !== null && points[hoveredIdx] && (
          <div className="rounded-xl bg-[#DCFCE7]/85 border border-[#16A34A]/20 px-3 py-1 text-xs font-medium text-[#14532D] tabular-nums">
            {points[hoveredIdx].item[labelKey]}: {formatNumber(points[hoveredIdx].item[valueKey])} {unit}
          </div>
        )}
      </div>

      <div className="w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full min-w-[380px] overflow-visible"
          role="img"
          aria-label={title}
        >
          <defs>
            <linearGradient id="rescueAreaFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#16A34A" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#16A34A" stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {/* Horizontal grid lines */}
          {[0, 0.25, 0.5, 0.75, 1].map((step) => {
            const y = padY + step * (height - padY * 2);
            const gridVal = Math.round(maxVal * (1 - step));
            return (
              <g key={step}>
                <line
                  x1={padX}
                  x2={width - padX}
                  y1={y}
                  y2={y}
                  stroke="rgba(20, 83, 45, 0.08)"
                  strokeDasharray="4 4"
                />
                <text
                  x={padX - 8}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-slate-400 font-mono text-[10px]"
                >
                  {gridVal}
                </text>
              </g>
            );
          })}

          <path d={areaPath} fill="url(#rescueAreaFill)" />
          <path
            d={linePath}
            fill="none"
            stroke="#16A34A"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {points.map((pt, i) => {
            const active = hoveredIdx === i || i === points.length - 1;
            return (
              <g
                key={i}
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="cursor-pointer"
              >
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={active ? 5 : 3.5}
                  fill={active ? '#14532D' : '#16A34A'}
                  stroke="#FFFFFF"
                  strokeWidth="2"
                />
                <text
                  x={pt.x}
                  y={height - 4}
                  textAnchor="middle"
                  className="fill-slate-500 font-mono text-[10px]"
                >
                  {pt.item[labelKey]}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </GlassCard>
  );
}

export function CategoryBreakdownList({
  title,
  subtitle,
  items = [],
  unit = 'kg',
  className = '',
}) {
  const max = Math.max(...items.map((item) => Number(item.value) || 0), 1);

  return (
    <GlassCard className={cn('p-5 sm:p-6', className)}>
      <div className="mb-4">
        <h3 className="text-base font-semibold text-[#14532D]">{title}</h3>
        {subtitle && <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>}
      </div>
      <div className="space-y-3.5">
        {items.map((item, idx) => {
          const pct = Math.round(((Number(item.value) || 0) / max) * 100);
          return (
            <div key={item.label} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-slate-700">{item.label}</span>
                <span className="font-mono text-[#14532D] tabular-nums">
                  {formatNumber(item.value)} {unit}
                </span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-[#14532D]/8">
                <div
                  className={cn(
                    'h-full rounded-full transition-all duration-500',
                    idx === 0 ? 'bg-[#14532D]' : idx === 1 ? 'bg-[#16A34A]' : 'bg-[#22C55E]/75'
                  )}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </GlassCard>
  );
}
