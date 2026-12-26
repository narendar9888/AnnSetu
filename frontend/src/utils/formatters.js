export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

export function formatNumber(num) {
  if (num === null || num === undefined || Number.isNaN(Number(num))) return '0';
  return new Intl.NumberFormat('en-IN').format(Number(num));
}

export function formatWeightKg(value, unit = 'kg') {
  if (unit === 'kg') return `${value} kg`;
  return `${value} ${unit}`;
}

export function toKgEquivalent(quantity, unit) {
  const q = Number(quantity) || 0;
  switch (unit) {
    case 'kg':
      return q;
    case 'meals':
      return Math.round(q * 0.4 * 10) / 10;
    case 'trays':
      return Math.round(q * 3.5 * 10) / 10;
    case 'crates':
      return Math.round(q * 12 * 10) / 10;
    case 'liters':
      return q;
    default:
      return q;
  }
}

export function estimateMeals(quantity, unit) {
  if (unit === 'meals') return Math.round(Number(quantity) || 0);
  return Math.round(toKgEquivalent(quantity, unit) * 2.5);
}

export function formatRelativeTime(isoString) {
  if (!isoString) return 'Just now';
  const diffMs = new Date(isoString).getTime() - Date.now();
  const absMins = Math.round(Math.abs(diffMs) / 60000);
  if (absMins < 1) return 'Just now';
  if (absMins < 60) {
    return diffMs > 0 ? `in ${absMins}m` : `${absMins}m ago`;
  }
  const absHours = Math.round(absMins / 60);
  if (absHours < 24) {
    return diffMs > 0 ? `in ${absHours}h` : `${absHours}h ago`;
  }
  const absDays = Math.round(absHours / 24);
  return diffMs > 0 ? `in ${absDays}d` : `${absDays}d ago`;
}

export function formatDateTime(isoString) {
  if (!isoString) return '—';
  const d = new Date(isoString);
  return d.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatTimeRemaining(expiryIso) {
  if (!expiryIso) return 'No expiry';
  const diffMs = new Date(expiryIso).getTime() - Date.now();
  if (diffMs <= 0) return 'Expired';
  const mins = Math.floor(diffMs / 60000);
  const hours = Math.floor(mins / 60);
  const remMins = mins % 60;
  if (hours >= 24) {
    const days = Math.floor(hours / 24);
    return `${days}d ${hours % 24}h left`;
  }
  if (hours > 0) return `${hours}h ${remMins}m left`;
  return `${remMins}m left`;
}

export function getUrgencyLevel(expiryIso) {
  const diffHours = (new Date(expiryIso).getTime() - Date.now()) / 3600000;
  if (diffHours <= 0) return 'expired';
  if (diffHours <= 3) return 'critical';
  if (diffHours <= 6) return 'soon';
  return 'fresh';
}
