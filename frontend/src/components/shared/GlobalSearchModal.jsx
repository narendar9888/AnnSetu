import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Package, Search, Truck, Users } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { useUIStore } from '@/store/uiStore';
import { useAuthStore } from '@/store/authStore';
import { useDeliveries, useDonations, useUsers } from '@/hooks/useFoodRescue';
import { StatusBadge } from '@/components/ui/StatusBadge';

export function GlobalSearchModal() {
  const open = useUIStore((s) => s.searchOpen);
  const setOpen = useUIStore((s) => s.setSearchOpen);
  const role = useAuthStore((s) => s.user?.role);
  const navigate = useNavigate();

  const [query, setQuery] = useState('');
  const { data: donations = [] } = useDonations();
  const { data: deliveries = [] } = useDeliveries();
  const { data: users = [] } = useUsers();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const list = [];

    donations
      .filter(
        (d) =>
          d.foodName.toLowerCase().includes(q) ||
          d.donorName.toLowerCase().includes(q) ||
          d.category.toLowerCase().includes(q)
      )
      .slice(0, 4)
      .forEach((d) =>
        list.push({
          id: d.id,
          icon: Package,
          title: d.foodName,
          subtitle: `${d.donorName} · ${d.quantity} ${d.unit}`,
          status: d.status,
          to: role === 'ngo' ? '/ngo/discover' : role === 'admin' ? '/admin/donations' : '/donor/donations',
        })
      );

    deliveries
      .filter(
        (d) =>
          d.foodName.toLowerCase().includes(q) ||
          d.ngoName.toLowerCase().includes(q)
      )
      .slice(0, 3)
      .forEach((d) =>
        list.push({
          id: d.id,
          icon: Truck,
          title: `Delivery: ${d.foodName}`,
          subtitle: `${d.donorName} → ${d.ngoName}`,
          status: d.status,
          to: role === 'volunteer' ? '/volunteer/active' : role === 'ngo' ? '/ngo/requests' : '/donor/requests',
        })
      );

    if (role === 'admin') {
      users
        .filter(
          (u) =>
            u.name.toLowerCase().includes(q) ||
            (u.organizationName || '').toLowerCase().includes(q)
        )
        .slice(0, 3)
        .forEach((u) =>
          list.push({
            id: u.id,
            icon: Users,
            title: u.organizationName || u.name,
            subtitle: `${u.role.toUpperCase()} · ${u.city}`,
            status: u.status,
            to: '/admin/users',
          })
        );
    }

    return list;
  }, [query, donations, deliveries, users, role]);

  return (
    <Modal
      open={open}
      onClose={() => setOpen(false)}
      title="Global Search"
      description="Jump to food listings, active rescues, or partner organizations"
      size="md"
    >
      <div className="space-y-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by food title, donor, NGO, or category"
            className="glass-input pl-10"
          />
        </div>

        {query && results.length === 0 && (
          <p className="py-6 text-center text-sm text-slate-500">
            No matching records found for “{query}”
          </p>
        )}

        <div className="space-y-2">
          {results.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setOpen(false);
                  navigate(item.to);
                }}
                className="flex w-full items-center justify-between gap-3 rounded-xl border border-[#14532D]/10 bg-white/75 p-3 text-left transition-colors hover:bg-[#DCFCE7]/50"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#14532D]">
                    <Icon className="h-4 w-4" strokeWidth={1.6} />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-[#14532D]">{item.title}</p>
                    <p className="truncate text-xs text-slate-500">{item.subtitle}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <StatusBadge status={item.status} />
                  <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </Modal>
  );
}
