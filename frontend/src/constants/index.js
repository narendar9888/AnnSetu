export const ROLES = {
  DONOR: 'donor',
  NGO: 'ngo',
  VOLUNTEER: 'volunteer',
  ADMIN: 'admin',
};

export const ROLE_LABELS = {
  donor: 'Food Donor',
  ngo: 'Verified NGO',
  volunteer: 'Rescue Volunteer',
  admin: 'Platform Admin',
};

export const ROLE_HOME_ROUTES = {
  donor: '/donor',
  ngo: '/ngo',
  volunteer: '/volunteer',
  admin: '/admin',
};

export const FOOD_CATEGORIES = [
  'Cooked Meals',
  'Bakery & Breads',
  'Fresh Produce',
  'Dairy & Beverages',
  'Packaged Dry Goods',
  'Event & Banquet Surplus',
];

export const FOOD_TYPES = [
  { value: 'veg', label: 'Vegetarian' },
  { value: 'vegan', label: 'Vegan' },
  { value: 'non-veg', label: 'Non-Vegetarian' },
];

export const QUANTITY_UNITS = ['kg', 'meals', 'trays', 'crates', 'liters'];

export const STORAGE_CONDITIONS = [
  'Hot Insulated (>60°C)',
  'Refrigerated (2°C – 5°C)',
  'Ambient Sealed',
  'Frozen (-18°C)',
];

export const DONATION_STATUSES = {
  PUBLISHED: 'published',
  PENDING: 'pending',
  ALLOCATED: 'allocated',
  IN_TRANSIT: 'in_transit',
  COMPLETED: 'completed',
  EXPIRED: 'expired',
  CANCELLED: 'cancelled',
  FLAGGED: 'flagged',
};

export const STATUS_META = {
  published: { label: 'Published', tone: 'mint' },
  pending: { label: 'Pending Request', tone: 'amber' },
  allocated: { label: 'Allocated', tone: 'sky' },
  in_transit: { label: 'In Transit', tone: 'emerald' },
  completed: { label: 'Completed', tone: 'forest' },
  expired: { label: 'Expired', tone: 'slate' },
  cancelled: { label: 'Cancelled', tone: 'rose' },
  flagged: { label: 'Flagged', tone: 'rose' },
  approved: { label: 'Approved', tone: 'emerald' },
  rejected: { label: 'Rejected', tone: 'rose' },
  partial: { label: 'Partially Allocated', tone: 'sky' },
  verified: { label: 'Verified', tone: 'emerald' },
  suspended: { label: 'Suspended', tone: 'rose' },
  active: { label: 'Active', tone: 'emerald' },
  more_info: { label: 'Docs Requested', tone: 'amber' },
  available: { label: 'Available', tone: 'mint' },
  accepted: { label: 'Accepted', tone: 'sky' },
  picked_up: { label: 'Collected', tone: 'emerald' },
  delivered: { label: 'Delivered', tone: 'forest' },
  open: { label: 'Open', tone: 'amber' },
  in_progress: { label: 'In Progress', tone: 'sky' },
  resolved: { label: 'Resolved', tone: 'emerald' },
};

export const FOOD_SAMPLE_IMAGES = [
  {
    label: 'Warm Rice & Curry Trays',
    url: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80',
  },
  {
    label: 'Artisan Bakery & Loaves',
    url: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=80',
  },
  {
    label: 'Fresh Harvest Produce',
    url: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=900&q=80',
  },
  {
    label: 'Packaged Meal Boxes',
    url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80',
  },
];
