import { create } from 'zustand';

export const useUIStore = create((set) => ({
  sidebarCollapsed: false,
  mobileNavOpen: false,
  notificationsOpen: false,
  chatOpen: false,
  searchOpen: false,
  toasts: [],

  toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
  setMobileNavOpen: (open) => set({ mobileNavOpen: open }),
  setNotificationsOpen: (open) => set({ notificationsOpen: open }),
  setChatOpen: (open) => set({ chatOpen: open }),
  setSearchOpen: (open) => set({ searchOpen: open }),

  pushToast: ({ title, description = '', tone = 'success' }) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    set((s) => ({
      toasts: [...s.toasts, { id, title, description, tone }],
    }));
    setTimeout(() => {
      set((s) => ({
        toasts: s.toasts.filter((t) => t.id !== id),
      }));
    }, 3600);
  },

  dismissToast: (id) =>
    set((s) => ({
      toasts: s.toasts.filter((t) => t.id !== id),
    })),
}));
