import { haversineDistanceKm } from './geo';

/**
 * Computes an intelligent match score (0 - 100) between a donation and an NGO profile
 * using distance, urgency/expiry feasibility, quantity alignment, and category preferences.
 */
export function computeSmartMatchScore(donation, ngoProfile) {
  const ngoLat = ngoProfile?.location?.lat ?? 12.9716;
  const ngoLng = ngoProfile?.location?.lng ?? 77.5946;
  const distanceKm = haversineDistanceKm(
    donation.location?.lat,
    donation.location?.lng,
    ngoLat,
    ngoLng
  );

  // Distance score (max 35 pts)
  const distanceScore = Math.max(0, 35 - distanceKm * 3.2);

  // Expiry feasibility (max 30 pts) — sweet spot 2 to 10 hours remaining
  const hoursLeft = Math.max(
    0,
    (new Date(donation.expiryTime).getTime() - Date.now()) / 3600000
  );
  let expiryScore = 0;
  if (hoursLeft >= 1.5 && hoursLeft <= 6) expiryScore = 30;
  else if (hoursLeft > 6 && hoursLeft <= 18) expiryScore = 25;
  else if (hoursLeft > 0.5 && hoursLeft < 1.5) expiryScore = 18;
  else if (hoursLeft > 18) expiryScore = 20;

  // Category alignment (max 20 pts)
  const preferredCategories = ngoProfile?.preferredCategories || [
    'Cooked Meals',
    'Bakery & Breads',
    'Fresh Produce',
  ];
  const categoryScore = preferredCategories.includes(donation.category) ? 20 : 10;

  // Quantity alignment (max 15 pts)
  const capacity = ngoProfile?.dailyCapacityKg || 60;
  const available = Number(donation.availableQuantity ?? donation.quantity) || 10;
  const ratio = Math.min(1, available / Math.max(10, capacity * 0.6));
  const quantityScore = Math.round(ratio * 15);

  const total = Math.min(
    99,
    Math.max(45, Math.round(distanceScore + expiryScore + categoryScore + quantityScore))
  );

  return {
    score: total,
    distanceKm,
    reasons: [
      distanceKm <= 4 ? 'Close proximity' : `${distanceKm} km route`,
      hoursLeft <= 5 ? 'Priority rescue window' : 'Safe transit window',
      preferredCategories.includes(donation.category)
        ? 'Matches NGO meal profile'
        : 'Broad nutrition fit',
    ],
  };
}
