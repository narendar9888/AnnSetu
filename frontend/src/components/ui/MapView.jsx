import { useState } from 'react';
import { ExternalLink, MapPin, Navigation, Truck } from 'lucide-react';
import { GlassCard } from './GlassCard';
import { cn } from '@/utils/formatters';
import { buildGoogleMapsDirectionsUrl, estimateEtaMinutes, haversineDistanceKm } from '@/utils/geo';

// Bounding box around Bengaluru metro area for crisp coordinate projection
const BOUNDS = {
  minLat: 12.90,
  maxLat: 13.04,
  minLng: 77.52,
  maxLng: 77.68,
};

function project(lat, lng) {
  const xPct = Math.min(92, Math.max(8, ((lng - BOUNDS.minLng) / (BOUNDS.maxLng - BOUNDS.minLng)) * 100));
  const yPct = Math.min(88, Math.max(12, (1 - (lat - BOUNDS.minLat) / (BOUNDS.maxLat - BOUNDS.minLat)) * 100));
  return { x: xPct, y: yPct };
}

function unproject(xPct, yPct) {
  const lng = BOUNDS.minLng + (xPct / 100) * (BOUNDS.maxLng - BOUNDS.minLng);
  const lat = BOUNDS.minLat + (1 - yPct / 100) * (BOUNDS.maxLat - BOUNDS.minLat);
  return {
    lat: Number(lat.toFixed(4)),
    lng: Number(lng.toFixed(4)),
  };
}

export function MapView({
  markers = [],
  route = null, // { from: {lat, lng, label}, to: {lat, lng, label}, volunteer?: {lat, lng, label} }
  selectedMarkerId,
  onSelectMarker,
  pickerMode = false,
  pickedLocation = null,
  onPickLocation,
  height = 'h-72',
  title = 'Live Rescue Map',
}) {
  const [hoverInfo, setHoverInfo] = useState(null);

  const handleSvgClick = (e) => {
    if (!pickerMode || !onPickLocation) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = ((e.clientX - rect.left) / rect.width) * 100;
    const yPct = ((e.clientY - rect.top) / rect.height) * 100;
    onPickLocation(unproject(xPct, yPct));
  };

  const fromPt = route?.from ? project(route.from.lat, route.from.lng) : null;
  const toPt = route?.to ? project(route.to.lat, route.to.lng) : null;
  const volPt = route?.volunteer ? project(route.volunteer.lat, route.volunteer.lng) : null;

  const routeDistance =
    route?.from && route?.to
      ? haversineDistanceKm(route.from.lat, route.from.lng, route.to.lat, route.to.lng)
      : null;

  return (
    <GlassCard className="overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#14532D]/10 px-4 py-3 bg-white/50">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#DCFCE7] text-[#14532D]">
            <Navigation className="h-3.5 w-3.5" strokeWidth={1.75} />
          </span>
          <div>
            <p className="text-xs font-semibold text-[#14532D]">{title}</p>
            {pickerMode && (
              <p className="text-[11px] text-slate-500">Click anywhere on the map to set pickup pin</p>
            )}
          </div>
        </div>

        {routeDistance !== null && (
          <div className="flex items-center gap-3 text-xs tabular-nums">
            <span className="rounded-lg bg-[#DCFCE7]/80 px-2.5 py-1 font-medium text-[#14532D]">
              {routeDistance} km · ~{estimateEtaMinutes(routeDistance)} min ETA
            </span>
            <a
              href={buildGoogleMapsDirectionsUrl(route.to.lat, route.to.lng, route.to.label)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#16A34A] hover:text-[#14532D]"
            >
              Google Maps <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        )}
      </div>

      <div
        onClick={handleSvgClick}
        className={cn(
          'relative w-full overflow-hidden bg-gradient-to-br from-[#F0FDF4] via-[#F8FAF8] to-[#DCFCE7]/50 select-none',
          height,
          pickerMode && 'cursor-crosshair'
        )}
      >
        {/* Subtle vector street grid */}
        <svg className="absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 100 100">
          {/* Parks / green zones */}
          <ellipse cx="24" cy="30" rx="11" ry="8" fill="rgba(22, 163, 74, 0.08)" />
          <ellipse cx="74" cy="68" rx="14" ry="10" fill="rgba(22, 163, 74, 0.07)" />

          {/* Secondary roads */}
          {[15, 30, 45, 60, 75, 90].map((v) => (
            <g key={v}>
              <line x1="0" y1={v} x2="100" y2={v} stroke="rgba(20, 83, 45, 0.07)" strokeWidth="0.35" />
              <line x1={v} y1="0" x2={v} y2="100" stroke="rgba(20, 83, 45, 0.07)" strokeWidth="0.35" />
            </g>
          ))}

          {/* Primary arterial corridors */}
          <path d="M 0 54 Q 48 44 100 58" fill="none" stroke="rgba(255,255,255,0.9)" strokeWidth="1.6" />
          <path d="M 46 0 Q 52 50 42 100" fill="none" stroke="rgba(255,255,255,0.9)" strokeWidth="1.6" />
          <path d="M 10 15 L 88 85" fill="none" stroke="rgba(20, 83, 45, 0.09)" strokeWidth="0.8" />

          {/* Active route path */}
          {fromPt && toPt && (
            <g>
              <path
                d={`M ${fromPt.x} ${fromPt.y} Q ${(fromPt.x + toPt.x) / 2} ${Math.min(fromPt.y, toPt.y) - 8} ${toPt.x} ${toPt.y}`}
                fill="none"
                stroke="#16A34A"
                strokeWidth="1.2"
                strokeDasharray="2.5 2"
              />
            </g>
          )}
        </svg>

        {/* Route Endpoints */}
        {fromPt && (
          <div
            style={{ left: `${fromPt.x}%`, top: `${fromPt.y}%` }}
            className="absolute -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center"
          >
            <span className="rounded-md bg-[#14532D] px-2 py-0.5 text-[10px] font-medium text-white shadow mb-1 whitespace-nowrap">
              Pickup: {route.from.label}
            </span>
            <span className="h-3.5 w-3.5 rounded-full bg-[#16A34A] ring-4 ring-[#DCFCE7] border-2 border-white" />
          </div>
        )}

        {toPt && (
          <div
            style={{ left: `${toPt.x}%`, top: `${toPt.y}%` }}
            className="absolute -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center"
          >
            <span className="rounded-md bg-white/95 border border-[#14532D]/20 px-2 py-0.5 text-[10px] font-semibold text-[#14532D] shadow mb-1 whitespace-nowrap">
              Drop: {route.to.label}
            </span>
            <span className="h-3.5 w-3.5 rounded-full bg-[#14532D] ring-4 ring-[#14532D]/15 border-2 border-white" />
          </div>
        )}

        {volPt && (
          <div
            style={{ left: `${volPt.x}%`, top: `${volPt.y}%` }}
            className="absolute -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#16A34A] text-white shadow-md ring-4 ring-[#DCFCE7]">
              <Truck className="h-3.5 w-3.5" strokeWidth={1.75} />
            </span>
          </div>
        )}

        {/* Interactive Markers */}
        {markers.map((marker) => {
          const pt = project(marker.lat, marker.lng);
          const selected = selectedMarkerId === marker.id;
          return (
            <button
              key={marker.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectMarker?.(marker);
              }}
              onMouseEnter={() => setHoverInfo(marker)}
              onMouseLeave={() => setHoverInfo(null)}
              style={{ left: `${pt.x}%`, top: `${pt.y}%` }}
              className={cn(
                'absolute -translate-x-1/2 -translate-y-1/2 z-10 flex items-center gap-1 rounded-full border px-2 py-1 text-[11px] font-medium shadow-sm transition-transform',
                selected
                  ? 'bg-[#14532D] text-white border-[#14532D] scale-110 z-20'
                  : 'bg-white/95 text-[#14532D] border-[#16A34A]/30 hover:scale-105'
              )}
            >
              <MapPin className="h-3 w-3 shrink-0" strokeWidth={1.75} />
              <span className="max-w-[110px] truncate">{marker.label}</span>
            </button>
          );
        })}

        {/* Picked location pin */}
        {pickerMode && pickedLocation && (
          <div
            style={{
              left: `${project(pickedLocation.lat, pickedLocation.lng).x}%`,
              top: `${project(pickedLocation.lat, pickedLocation.lng).y}%`,
            }}
            className="absolute -translate-x-1/2 -translate-y-full z-20 flex flex-col items-center pointer-events-none"
          >
            <div className="rounded-lg bg-[#14532D] px-2 py-0.5 text-[10px] font-mono text-white shadow mb-1">
              {pickedLocation.lat}, {pickedLocation.lng}
            </div>
            <MapPin className="h-6 w-6 text-[#16A34A] drop-shadow" fill="#DCFCE7" strokeWidth={1.8} />
          </div>
        )}

        {/* Hover preview pill */}
        {hoverInfo && (
          <div className="pointer-events-none absolute bottom-3 left-3 z-30 rounded-xl glass-panel-strong px-3 py-2 text-xs">
            <p className="font-semibold text-[#14532D]">{hoverInfo.label}</p>
            {hoverInfo.meta && <p className="text-slate-600 mt-0.5">{hoverInfo.meta}</p>}
          </div>
        )}
      </div>
    </GlassCard>
  );
}
