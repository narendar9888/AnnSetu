import { Link, Outlet } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  MapPin,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { AnnSetuIcon, BrandMark } from '@/components/shared/BrandMark';

export function AuthLayout() {
  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Left Brand & Glass Showcase Panel */}
      <div className="relative hidden lg:flex lg:w-[46%] flex-col justify-between overflow-hidden bg-gradient-to-br from-[#052E16] via-[#14532D] to-[#0D3B21] p-9 xl:p-11 text-white">
        {/* Subtle atmospheric depth & botanical grid for glass refraction */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(circle at 18% 18%, rgba(34, 197, 94, 0.28), transparent 45%), radial-gradient(circle at 86% 78%, rgba(74, 222, 128, 0.16), transparent 48%), radial-gradient(rgba(220, 252, 231, 0.08) 1px, transparent 1px)',
            backgroundSize: '100% 100%, 100% 100%, 24px 24px',
          }}
        />

        {/* Top Navigation Row */}
        <div className="relative z-10 flex items-center justify-between gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-xs font-medium text-[#DCFCE7] backdrop-blur-md transition-colors hover:bg-white/15 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to AnnSetu
          </Link>

          <div className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3 py-1.5 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-[#4ADE80]" />
            <span className="text-[11px] font-medium text-[#DCFCE7]">
              Verified Rescue Network
            </span>
          </div>
        </div>

        {/* Core Messaging + Frosted Glass Live Custody Preview */}
        <div className="relative z-10 my-auto space-y-6 py-6 max-w-lg">
          <div className="inline-flex items-center gap-2.5 rounded-2xl border border-white/15 bg-white/10 px-3.5 py-2 backdrop-blur-md">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white shadow-sm">
              <AnnSetuIcon className="h-6 w-6" />
            </div>
            <div className="leading-tight">
              <p className="text-sm font-bold tracking-tight text-white">
                Ann<span className="text-[#86EFAC]">Setu</span>
              </p>
              <p className="text-[10px] text-[#DCFCE7]/80">Bridge of Surplus & Care</p>
            </div>
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl xl:text-[34px] font-semibold leading-[1.16] tracking-tight text-white">
              Turn kitchen surplus into verified community meals within hours
            </h1>
            <p className="text-sm leading-relaxed text-[#DCFCE7]/85">
              Every donation is smart-matched by distance and shelf life, confirmed with dual OTP
              handover codes, and logged for transparent impact reporting.
            </p>
          </div>

          {/* Frosted Glass Live Rescue Preview Card */}
          <div className="rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-xl shadow-glass space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#16A34A] text-white">
                  <Truck className="h-3.5 w-3.5" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-white">Saffron Courtyard → HopePlate Trust</p>
                  <p className="text-[11px] text-[#DCFCE7]/75">45 kg Cooked Meals · 4.2 km corridor</p>
                </div>
              </div>
              <span className="rounded-full bg-[#4ADE80]/20 border border-[#4ADE80]/35 px-2.5 py-0.5 text-[10px] font-semibold text-[#BBF7D0]">
                OTP Verified
              </span>
            </div>

            {/* Route Progress Bar */}
            <div className="space-y-1.5">
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-[#4ADE80] to-[#DCFCE7]" />
              </div>
              <div className="flex items-center justify-between text-[10px] text-[#DCFCE7]/75 tabular-nums">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3 w-3 text-[#4ADE80]" /> Indiranagar Pickup
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3 w-3 text-[#4ADE80]" /> 12 min ETA
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-1 tabular-nums">
              <div className="rounded-xl border border-white/12 bg-white/10 px-3 py-2">
                <p className="text-sm font-semibold text-white">1,595 kg</p>
                <p className="text-[10px] text-[#DCFCE7]/75">Food Rescued</p>
              </div>
              <div className="rounded-xl border border-white/12 bg-white/10 px-3 py-2">
                <p className="text-sm font-semibold text-[#86EFAC]">3,909</p>
                <p className="text-[10px] text-[#DCFCE7]/75">Meals Served</p>
              </div>
              <div className="rounded-xl border border-white/12 bg-white/10 px-3 py-2">
                <p className="text-sm font-semibold text-white">19+</p>
                <p className="text-[10px] text-[#DCFCE7]/75">Verified NGOs</p>
              </div>
            </div>
          </div>

          <div className="space-y-2.5 pt-1">
            {[
              'Role-scoped workspaces for Donors, NGOs, and Volunteers',
              'Smart expiry and distance matching with live route tracking',
              'Audit-ready food safety logs and digital impact certificates',
            ].map((line) => (
              <div key={line} className="flex items-center gap-2.5 text-xs text-[#DCFCE7]/90">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#4ADE80]" strokeWidth={1.75} />
                <span>{line}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Governance Note */}
        <div className="relative z-10 flex items-center gap-2.5 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-xs text-[#DCFCE7]/90 backdrop-blur-md">
          <ShieldCheck className="h-4 w-4 shrink-0 text-[#4ADE80]" />
          <span>Admin accounts are provisioned exclusively via internal governance credentials.</span>
        </div>
      </div>

      {/* Right Form Panel */}
      <div className="flex-1 flex flex-col justify-center px-4 py-8 sm:px-8 lg:px-14">
        <div className="mx-auto w-full max-w-lg">
          <div className="mb-6 flex items-center justify-between lg:hidden">
            <BrandMark to="/" />
            <Link to="/" className="text-xs font-medium text-[#14532D] hover:text-[#16A34A]">
              Home
            </Link>
          </div>
          <Outlet />
        </div>
      </div>
    </div>
  );
}
