import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { BrandMark } from '@/components/shared/BrandMark';
import { Button } from '@/components/ui/Button';
import { useAuthStore } from '@/store/authStore';
import { ROLE_HOME_ROUTES } from '@/constants';

const navLinks = [
  { to: '/how-it-works', label: 'How It Works' },
  { to: '/food-safety', label: 'Food Safety' },
  { to: '/about', label: 'About' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
];

export function PublicLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isAuthenticated, user } = useAuthStore();

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-40 px-4 sm:px-6 pt-3">
        <div className="mx-auto max-w-7xl rounded-2xl glass-panel-strong px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <BrandMark to="/" />

          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#DCFCE7]/80 text-[#14532D]'
                      : 'text-slate-600 hover:bg-[#14532D]/5 hover:text-[#14532D]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            {isAuthenticated && user ? (
              <Link to={ROLE_HOME_ROUTES[user.role] || '/'}>
                <Button size="sm">Open Dashboard</Button>
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-3 py-2 text-sm font-medium text-[#14532D] hover:text-[#16A34A] transition-colors"
                >
                  Sign in
                </Link>
                <Link to="/register">
                  <Button size="sm">Join AnnSetu</Button>
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="md:hidden rounded-xl p-2 text-[#14532D] hover:bg-[#DCFCE7]/60"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="mx-auto mt-2 max-w-7xl rounded-2xl glass-panel-strong p-4 md:hidden space-y-2">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className="block rounded-xl px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-[#DCFCE7]/60 hover:text-[#14532D]"
              >
                {link.label}
              </NavLink>
            ))}
            <div className="flex items-center gap-2 border-t border-[#14532D]/10 pt-3">
              <Link to="/login" className="flex-1" onClick={() => setMobileOpen(false)}>
                <Button variant="glass" size="sm" className="w-full">
                  Sign in
                </Button>
              </Link>
              <Link to="/register" className="flex-1" onClick={() => setMobileOpen(false)}>
                <Button size="sm" className="w-full">
                  Register
                </Button>
              </Link>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="mt-16 border-t border-[#14532D]/10 bg-white/55 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 grid gap-8 md:grid-cols-4">
          <div className="space-y-3 md:col-span-1">
            <BrandMark to="/" />
            <p className="text-xs leading-relaxed text-slate-600">
              Real-time surplus food rescue connecting kitchens, verified NGOs, and volunteer
              riders with verified chain-of-custody tracking.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-[#14532D] mb-3">Platform</h4>
            <ul className="space-y-2 text-xs text-slate-600">
              <li><Link to="/how-it-works" className="hover:text-[#16A34A]">How It Works</Link></li>
              <li><Link to="/food-safety" className="hover:text-[#16A34A]">Food Safety Guidelines</Link></li>
              <li><Link to="/about" className="hover:text-[#16A34A]">About Us</Link></li>
              <li><Link to="/faq" className="hover:text-[#16A34A]">Frequently Asked Questions</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-[#14532D] mb-3">Portals</h4>
            <ul className="space-y-2 text-xs text-slate-600">
              <li><Link to="/login" className="hover:text-[#16A34A]">Donor Portal</Link></li>
              <li><Link to="/login" className="hover:text-[#16A34A]">NGO Marketplace</Link></li>
              <li><Link to="/login" className="hover:text-[#16A34A]">Volunteer Rider App</Link></li>
              <li><Link to="/contact" className="hover:text-[#16A34A]">Partner Support</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-[#14532D] mb-3">Legal & Governance</h4>
            <ul className="space-y-2 text-xs text-slate-600">
              <li><Link to="/privacy" className="hover:text-[#16A34A]">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-[#16A34A]">Terms & Conditions</Link></li>
              <li><Link to="/food-safety" className="hover:text-[#16A34A]">Cold-Chain Compliance</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-[#14532D]/10 py-4 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} AnnSetu Ecosystem. Built for zero edible food waste.
        </div>
      </footer>
    </div>
  );
}
