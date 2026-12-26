import { AnimatePresence, motion } from 'framer-motion';
import { Bell, CheckCheck, Clock, Package, ShieldCheck, Truck, X } from 'lucide-react';
import { useUIStore } from '@/store/uiStore';
import { useAuthStore } from '@/store/authStore';
import { useAppMutations, useNotifications } from '@/hooks/useFoodRescue';
import { formatRelativeTime } from '@/utils/formatters';
import { Button } from '@/components/ui/Button';

const typeIcons = {
  donation: Package,
  request: Clock,
  delivery: Truck,
  verification: ShieldCheck,
};

export function NotificationDrawer() {
  const open = useUIStore((s) => s.notificationsOpen);
  const setOpen = useUIStore((s) => s.setNotificationsOpen);
  const role = useAuthStore((s) => s.user?.role);
  const { data: notifications = [] } = useNotifications();
  const { markNotificationsRead } = useAppMutations();

  const visible = notifications.filter((n) => n.role === 'all' || !role || n.role === role);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 bg-[#052E16]/25 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: 360 }}
            animate={{ x: 0 }}
            exit={{ x: 360 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex h-full w-full max-w-md flex-col glass-panel-strong border-l border-[#14532D]/15"
          >
            <div className="flex items-center justify-between border-b border-[#14532D]/10 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <Bell className="h-4 w-4 text-[#16A34A]" strokeWidth={1.75} />
                <h3 className="text-sm font-semibold text-[#14532D]">Live Notifications</h3>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="xs"
                  onClick={() => markNotificationsRead.mutate()}
                >
                  <CheckCheck className="h-3.5 w-3.5" />
                  Mark read
                </Button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close notifications"
                  className="rounded-lg p-1.5 text-slate-500 hover:bg-[#14532D]/10"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
              {visible.map((item) => {
                const Icon = typeIcons[item.type] || Bell;
                return (
                  <div
                    key={item.id}
                    className={`rounded-2xl border p-3.5 transition-colors ${
                      item.read
                        ? 'bg-white/55 border-[#14532D]/8'
                        : 'bg-[#DCFCE7]/45 border-[#16A34A]/25'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/90 text-[#14532D] border border-[#14532D]/10">
                        <Icon className="h-4 w-4" strokeWidth={1.6} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-xs font-semibold text-[#14532D]">{item.title}</p>
                          <span className="text-[11px] text-slate-500 tabular-nums shrink-0">
                            {formatRelativeTime(item.createdAt)}
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600">{item.message}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
