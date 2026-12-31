import { useEffect } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  BarChart3,
  Bell,
  CheckCircle2,
  ClipboardList,
  Compass,
  FileCheck2,
  History,
  Inbox,
  LayoutDashboard,
  LogOut,
  MapPin,
  Menu,
  MessageSquare,
  Package,
  PanelLeftClose,
  PanelLeftOpen,
  PlusCircle,
  Search,
  ShieldAlert,
  Truck,
  User,
  Users,
  X,
} from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { useUIStore } from '@/store/uiStore';
import { useNotifications } from '@/hooks/useFoodRescue';
import { ROLE_LABELS } from '@/constants';
import { BrandMark } from '@/components/shared/BrandMark';
import { NotificationDrawer } from '@/components/shared/NotificationDrawer';
import { ChatDrawer } from '@/components/shared/ChatDrawer';
import { GlobalSearchModal } from '@/components/shared/GlobalSearchModal';
import { cn } from '@/utils/formatters';

const NAV_BY_ROLE = {
  donor: [
    { to: '/donor', label: 'Overview', icon: LayoutDashboard, end: true },
    { to: '/donor/create', label: 'Create Donation', icon: PlusCircle },
    { to: '/donor/donations', label: 'My Donations', icon: Package },
    { to: '/donor/requests', label: 'Requests & Pickups', icon: Truck },
    { to: '/donor/analytics', label: 'Impact Analytics', icon: BarChart3 },
    { to: '/donor/profile', label: 'Profile', icon: User },
  ],
  ngo: [
    { to: '/ngo', label: 'Overview', icon: LayoutDashboard, end: true },
    { to: '/ngo/discover', label: 'Discover Food', icon: Compass },
    { to: '/ngo/requests', label: 'Requests & Deliveries', icon: Truck },
    { to: '/ngo/distributions', label: 'Distributions', icon: ClipboardList },
    { to: '/ngo/impact', label: 'Impact Dashboard', icon: BarChart3 },
    { to: '/ngo/profile', label: 'Profile', icon: User },
  ],
  volunteer: [
    { to: '/volunteer', label: 'Dashboard', icon: LayoutDashboard, end: true },
    { to: '/volunteer/tasks', label: 'Nearby Tasks', icon: MapPin },
    { to: '/volunteer/active', label: 'Active Delivery', icon: Truck },
    { to: '/volunteer/history', label: 'History & Rewards', icon: History },
    { to: '/volunteer/profile', label: 'Profile', icon: User },
  ],
  admin: [
    { to: '/admin', label: 'Overview', icon: LayoutDashboard, end: true },
    { to: '/admin/users', label: 'User Management', icon: Users },
    { to: '/admin/verifications', label: 'NGO Verifications', icon: FileCheck2 },
    { to: '/admin/donations', label: 'Operations Monitor', icon: ShieldAlert },
    { to: '/admin/inquiries', label: 'Support Inquiries', icon: Inbox },
    { to: '/admin/audit-logs', label: 'Audit Logs', icon: CheckCircle2 },
    { to: '/admin/profile', label: 'Profile', icon: User },
  ],
};

export function DashboardLayout() {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const navigate = useNavigate();

  const {
    sidebarCollapsed,
    toggleSidebar,
    mobileNavOpen,
    setMobileNavOpen,
    setNotificationsOpen,
    setChatOpen,
    setSearchOpen,
  } = useUIStore();

  const { data: notifications = [] } = useNotifications();
  const unreadCount = notifications.filter(
    (n) => !n.read && (n.role === 'all' || n.role === user?.role)
  ).length;

  const navItems = NAV_BY_ROLE[user?.role] || NAV_BY_ROLE.donor;

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [setSearchOpen]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex bg-transparent">
      {/* Desktop Sidebar */}
      <aside
        className={cn(
          'hidden lg:flex flex-col sticky top-0 h-screen p-3 transition-[width] duration-200 shrink-0',
          sidebarCollapsed ? 'w-[84px]' : 'w-[264px]'
        )}
      >
        <div className="flex-1 flex flex-col rounded-2xl glass-panel-strong overflow-hidden">
          <div className="flex items-center justify-between gap-2 border-b border-[#14532D]/10 px-4 h-16">
            <BrandMark to={navItems[0].to} compact={sidebarCollapsed} />
            <button
              type="button"
              onClick={toggleSidebar}
              aria-label="Toggle sidebar"
              className="rounded-lg p-1.5 text-slate-500 hover:bg-[#14532D]/8 hover:text-[#14532D]"
            >
              {sidebarCollapsed ? (
                <PanelLeftOpen className="h-4 w-4" />
              ) : (
                <PanelLeftClose className="h-4 w-4" />
              )}
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-[#14532D] text-white shadow-sm'
                        : 'text-slate-700 hover:bg-[#DCFCE7]/60 hover:text-[#14532D]',
                      sidebarCollapsed && 'justify-center px-2'
                    )
                  }
                >
                  <Icon className="h-4 w-4 shrink-0" strokeWidth={1.65} />
                  {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
                </NavLink>
              );
            })}
          </div>

          <div className="border-t border-[#14532D]/10 p-3 space-y-2">
            {!sidebarCollapsed && (
              <div className="rounded-xl bg-[#DCFCE7]/50 border border-[#16A34A]/15 px-3 py-2.5">
                <p className="truncate text-xs font-semibold text-[#14532D]">
                  {user?.organizationName || user?.name}
                </p>
                <p className="text-[11px] text-[#15803D]">{ROLE_LABELS[user?.role]}</p>
              </div>
            )}
            <button
              type="button"
              onClick={handleLogout}
              className={cn(
                'flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-slate-600 hover:bg-rose-50 hover:text-rose-700 transition-colors',
                sidebarCollapsed && 'justify-center'
              )}
            >
              <LogOut className="h-4 w-4 shrink-0" strokeWidth={1.65} />
              {!sidebarCollapsed && <span>Sign out</span>}
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            onClick={() => setMobileNavOpen(false)}
            className="fixed inset-0 bg-[#052E16]/30 backdrop-blur-sm"
          />
          <aside className="relative z-10 flex w-72 flex-col glass-panel-strong h-full p-4">
            <div className="flex items-center justify-between pb-4 border-b border-[#14532D]/10">
              <BrandMark to={navItems[0].to} />
              <button
                type="button"
                onClick={() => setMobileNavOpen(false)}
                className="rounded-lg p-1.5 text-slate-500"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 py-4 space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    onClick={() => setMobileNavOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium',
                        isActive
                          ? 'bg-[#14532D] text-white'
                          : 'text-slate-700 hover:bg-[#DCFCE7]/60'
                      )
                    }
                  >
                    <Icon className="h-4 w-4" strokeWidth={1.65} />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium text-rose-700 hover:bg-rose-50"
            >
              <LogOut className="h-4 w-4" />
              Sign out
            </button>
          </aside>
        </div>
      )}

      {/* Main Content Shell */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 px-4 sm:px-6 pt-3">
          <div className="rounded-2xl glass-panel-strong h-14 px-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setMobileNavOpen(true)}
                aria-label="Open menu"
                className="lg:hidden rounded-xl p-1.5 text-[#14532D] hover:bg-[#DCFCE7]/60"
              >
                <Menu className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="hidden sm:flex items-center gap-2.5 rounded-xl border border-[#14532D]/12 bg-white/75 px-3 py-1.5 text-xs text-slate-500 hover:border-[#16A34A]/40 transition-colors w-60 md:w-72"
              >
                <Search className="h-3.5 w-3.5 text-slate-400" />
                <span className="flex-1 text-left">Search donations, NGOs...</span>
                <kbd className="rounded bg-[#14532D]/8 px-1.5 py-0.5 font-mono text-[10px] text-[#14532D]">
                  ⌘K
                </kbd>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search"
                className="sm:hidden rounded-xl p-2 text-slate-600 hover:bg-[#DCFCE7]/60"
              >
                <Search className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => setChatOpen(true)}
                aria-label="Open rescue chat"
                className="rounded-xl border border-[#14532D]/10 bg-white/70 p-2 text-[#14532D] hover:bg-[#DCFCE7]/60 transition-colors"
              >
                <MessageSquare className="h-4 w-4" strokeWidth={1.65} />
              </button>

              <button
                type="button"
                onClick={() => setNotificationsOpen(true)}
                aria-label="Open notifications"
                className="relative rounded-xl border border-[#14532D]/10 bg-white/70 p-2 text-[#14532D] hover:bg-[#DCFCE7]/60 transition-colors"
              >
                <Bell className="h-4 w-4" strokeWidth={1.65} />
                {unreadCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#16A34A] px-1 font-mono text-[10px] font-semibold text-white">
                    {unreadCount}
                  </span>
                )}
              </button>

              <div className="hidden sm:flex items-center gap-2 pl-2 border-l border-[#14532D]/10">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#14532D] text-xs font-semibold text-[#DCFCE7]">
                  {(user?.name || 'U').slice(0, 2).toUpperCase()}
                </div>
                <div className="leading-tight">
                  <p className="text-xs font-semibold text-[#14532D]">{user?.name}</p>
                  <p className="text-[11px] text-slate-500">{ROLE_LABELS[user?.role]}</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        <main
          className={cn(
            'flex-1 px-4 sm:px-6 py-6 mx-auto w-full max-w-[1440px]',
            user?.role === 'volunteer' && 'pb-24 lg:pb-8'
          )}
        >
          <Outlet />
        </main>
      </div>

      {/* Mobile-first Bottom Navigation Bar for Volunteers */}
      {user?.role === 'volunteer' && (
        <nav className="fixed bottom-3 left-3 right-3 z-40 lg:hidden rounded-2xl glass-panel-strong border border-[#14532D]/15 px-2 py-1.5 flex items-center justify-around shadow-glassLg">
          {navItems.slice(0, 4).map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  cn(
                    'flex flex-col items-center gap-1 rounded-xl px-3 py-1.5 text-[11px] font-medium transition-colors',
                    isActive ? 'bg-[#14532D] text-white' : 'text-slate-600'
                  )
                }
              >
                <Icon className="h-4 w-4" strokeWidth={1.75} />
                <span>{item.label.split(' ')[0]}</span>
              </NavLink>
            );
          })}
        </nav>
      )}

      <NotificationDrawer />
      <ChatDrawer />
      <GlobalSearchModal />
    </div>
  );
}
