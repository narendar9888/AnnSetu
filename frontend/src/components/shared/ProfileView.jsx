import { useState } from 'react';
import { Award, CheckCircle2, Eye, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { useUIStore } from '@/store/uiStore';
import { ROLE_LABELS } from '@/constants';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/Button';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { CertificateModal } from '@/components/ui/CertificateModal';
import { DocumentPreviewModal } from '@/components/shared/DocumentPreviewModal';

export function ProfileView() {
  const user = useAuthStore((s) => s.user);
  const updateUserProfile = useAuthStore((s) => s.updateUserProfile);
  const pushToast = useUIStore((s) => s.pushToast);

  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [address, setAddress] = useState(user?.address || '');
  const [city, setCity] = useState(user?.city || '');
  const [certOpen, setCertOpen] = useState(false);
  const [previewDoc, setPreviewDoc] = useState(null);

  const handleSave = (e) => {
    e.preventDefault();
    updateUserProfile({ name, phone, address, city });
    pushToast({ title: 'Profile updated', description: 'Your account details are saved.' });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-semibold text-[#14532D]">Profile & Verification</h1>
          <p className="text-sm text-slate-600">Manage organization details, contact info, and credentials</p>
        </div>
        <Button variant="mint" size="sm" onClick={() => setCertOpen(true)}>
          <Award className="h-4 w-4" />
          View Impact Certificate
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <GlassCard className="p-6 space-y-5">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#14532D] text-lg font-semibold text-[#DCFCE7]">
              {(user?.name || 'FR').slice(0, 2).toUpperCase()}
            </div>
            <div>
              <h2 className="text-base font-semibold text-[#14532D]">
                {user?.organizationName || user?.name}
              </h2>
              <p className="text-xs text-slate-600">{ROLE_LABELS[user?.role] || 'Member'}</p>
              <div className="mt-1.5">
                <StatusBadge status={user?.verified ? 'verified' : 'pending'} />
              </div>
            </div>
          </div>

          <div className="space-y-2.5 border-t border-[#14532D]/10 pt-4 text-xs text-slate-600">
            <div className="flex items-center gap-2">
              <Mail className="h-3.5 w-3.5 text-[#16A34A]" />
              <span>{user?.email}</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-3.5 w-3.5 text-[#16A34A]" />
              <span>{user?.phone || '+91 98450 00000'}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 text-[#16A34A]" />
              <span>{user?.address}</span>
            </div>
            {user?.registrationNumber && (
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-3.5 w-3.5 text-[#16A34A]" />
                <span className="font-mono">Reg: {user.registrationNumber}</span>
              </div>
            )}
          </div>

          {user?.documents?.length > 0 && (
            <div className="border-t border-[#14532D]/10 pt-4 space-y-2">
              <p className="text-xs font-semibold text-[#14532D]">Compliance Documents</p>
              {user.documents.map((doc) => (
                <button
                  key={doc.name}
                  type="button"
                  onClick={() => setPreviewDoc(doc)}
                  className="flex w-full items-center justify-between rounded-xl bg-white/75 border border-[#14532D]/12 px-3 py-2 text-xs hover:border-[#16A34A] hover:bg-[#DCFCE7]/40 transition-colors"
                >
                  <span className="truncate font-medium text-slate-700">{doc.name}</span>
                  <span className="inline-flex items-center gap-2 text-[#16A34A] font-medium shrink-0">
                    <CheckCircle2 className="h-3 w-3" /> {doc.status}
                    <Eye className="h-3.5 w-3.5 text-[#14532D]" />
                  </span>
                </button>
              ))}
            </div>
          )}
        </GlassCard>

        <GlassCard className="p-6 lg:col-span-2">
          <h3 className="text-base font-semibold text-[#14532D] mb-4">Update Account Information</h3>
          <form onSubmit={handleSave} className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-[#14532D] mb-1.5">Contact Name</label>
              <input
                className="glass-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#14532D] mb-1.5">Phone Number</label>
              <input
                className="glass-input"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-[#14532D] mb-1.5">Primary Address</label>
              <input
                className="glass-input"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#14532D] mb-1.5">City</label>
              <input
                className="glass-input"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />
            </div>
            <div className="sm:col-span-2 flex justify-end pt-2">
              <Button type="submit">Save Changes</Button>
            </div>
          </form>
        </GlassCard>
      </div>

      <CertificateModal
        open={certOpen}
        onClose={() => setCertOpen(false)}
        recipientName={user?.organizationName || user?.name || 'AnnSetu Partner'}
        roleLabel={ROLE_LABELS[user?.role] || 'Ecosystem Partner'}
        totalKg={user?.totalDeliveredKg || 340}
        mealsCount={(user?.totalDeliveredKg || 340) * 2.5}
        co2SavedKg={Math.round((user?.totalDeliveredKg || 340) * 2.5)}
      />

      <DocumentPreviewModal
        open={Boolean(previewDoc)}
        onClose={() => setPreviewDoc(null)}
        document={previewDoc}
        organization={user}
      />
    </div>
  );
}
