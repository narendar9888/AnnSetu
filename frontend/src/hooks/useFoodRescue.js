import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiService } from '@/services/apiService';
import { useAuthStore } from '@/store/authStore';
import { useUIStore } from '@/store/uiStore';

export const QUERY_KEYS = {
  PUBLIC_SNAPSHOT: ['public-snapshot'],
  DONATIONS: ['donations'],
  REQUESTS: ['requests'],
  DELIVERIES: ['deliveries'],
  DISTRIBUTIONS: ['distributions'],
  USERS: ['users'],
  AUDIT_LOGS: ['audit-logs'],
  NOTIFICATIONS: ['notifications'],
  MESSAGES: ['messages'],
  CONTACT_INQUIRIES: ['contact-inquiries'],
};

export function usePublicSnapshot() {
  return useQuery({
    queryKey: QUERY_KEYS.PUBLIC_SNAPSHOT,
    queryFn: () => apiService.getPublicSnapshot(),
  });
}

export function useDonations() {
  return useQuery({
    queryKey: QUERY_KEYS.DONATIONS,
    queryFn: () => apiService.getDonations(),
  });
}

export function useRequests() {
  return useQuery({
    queryKey: QUERY_KEYS.REQUESTS,
    queryFn: () => apiService.getRequests(),
  });
}

export function useDeliveries() {
  return useQuery({
    queryKey: QUERY_KEYS.DELIVERIES,
    queryFn: () => apiService.getDeliveries(),
  });
}

export function useDistributions() {
  return useQuery({
    queryKey: QUERY_KEYS.DISTRIBUTIONS,
    queryFn: () => apiService.getDistributions(),
  });
}

export function useUsers() {
  return useQuery({
    queryKey: QUERY_KEYS.USERS,
    queryFn: () => apiService.getUsers(),
  });
}

export function useAuditLogs() {
  return useQuery({
    queryKey: QUERY_KEYS.AUDIT_LOGS,
    queryFn: () => apiService.getAuditLogs(),
  });
}

export function useNotifications() {
  return useQuery({
    queryKey: QUERY_KEYS.NOTIFICATIONS,
    queryFn: () => apiService.getNotifications(),
    refetchInterval: 15000,
  });
}

export function useMessages() {
  return useQuery({
    queryKey: QUERY_KEYS.MESSAGES,
    queryFn: () => apiService.getMessages(),
  });
}

export function useContactInquiries() {
  return useQuery({
    queryKey: QUERY_KEYS.CONTACT_INQUIRIES,
    queryFn: () => apiService.getContactInquiries(),
  });
}

export function useAppMutations() {
  const qc = useQueryClient();
  const user = useAuthStore((s) => s.user);
  const pushToast = useUIStore((s) => s.pushToast);

  const invalidateAll = () => {
    qc.invalidateQueries({ queryKey: QUERY_KEYS.DONATIONS });
    qc.invalidateQueries({ queryKey: QUERY_KEYS.REQUESTS });
    qc.invalidateQueries({ queryKey: QUERY_KEYS.DELIVERIES });
    qc.invalidateQueries({ queryKey: QUERY_KEYS.DISTRIBUTIONS });
    qc.invalidateQueries({ queryKey: QUERY_KEYS.USERS });
    qc.invalidateQueries({ queryKey: QUERY_KEYS.AUDIT_LOGS });
    qc.invalidateQueries({ queryKey: QUERY_KEYS.NOTIFICATIONS });
    qc.invalidateQueries({ queryKey: QUERY_KEYS.PUBLIC_SNAPSHOT });
    qc.invalidateQueries({ queryKey: QUERY_KEYS.CONTACT_INQUIRIES });
  };

  const createDonation = useMutation({
    mutationFn: (payload) => apiService.createDonation(payload, user),
    onSuccess: (data) => {
      invalidateAll();
      pushToast({
        title: 'Donation published',
        description: `${data.foodName} is now live for verified NGOs.`,
      });
    },
    onError: (err) => pushToast({ title: 'Could not publish', description: err.message, tone: 'error' }),
  });

  const updateDonationStatus = useMutation({
    mutationFn: (payload) => apiService.updateDonationStatus(payload),
    onSuccess: () => {
      invalidateAll();
      pushToast({ title: 'Donation updated' });
    },
  });

  const createRequest = useMutation({
    mutationFn: (payload) => apiService.createRequest(payload, user),
    onSuccess: () => {
      invalidateAll();
      pushToast({
        title: 'Request sent to donor',
        description: 'You will be notified once the allocation is approved.',
      });
    },
    onError: (err) => pushToast({ title: 'Request failed', description: err.message, tone: 'error' }),
  });

  const resolveRequest = useMutation({
    mutationFn: (payload) => apiService.resolveRequest(payload),
    onSuccess: (_, vars) => {
      invalidateAll();
      pushToast({
        title: vars.action === 'reject' ? 'Request declined' : 'Allocation approved',
        description:
          vars.action === 'reject'
            ? 'The NGO has been notified.'
            : 'A volunteer pickup task is now active.',
      });
    },
    onError: (err) => pushToast({ title: 'Action failed', description: err.message, tone: 'error' }),
  });

  const acceptDelivery = useMutation({
    mutationFn: (payload) => apiService.acceptDelivery(payload, user),
    onSuccess: () => {
      invalidateAll();
      pushToast({ title: 'Task accepted', description: 'Head to the donor pickup address.' });
    },
    onError: (err) => pushToast({ title: 'Unable to accept', description: err.message, tone: 'error' }),
  });

  const verifyPickup = useMutation({
    mutationFn: (payload) => apiService.verifyPickup(payload),
    onSuccess: () => {
      invalidateAll();
      pushToast({ title: 'Pickup verified', description: 'Navigate to the NGO drop location.' });
    },
    onError: (err) => pushToast({ title: 'Verification failed', description: err.message, tone: 'error' }),
  });

  const verifyDeliveryComplete = useMutation({
    mutationFn: (payload) => apiService.verifyDeliveryComplete(payload),
    onSuccess: () => {
      invalidateAll();
      pushToast({
        title: 'Delivery completed',
        description: 'Handover confirmed and impact metrics updated.',
      });
    },
    onError: (err) => pushToast({ title: 'Handover failed', description: err.message, tone: 'error' }),
  });

  const recordDistribution = useMutation({
    mutationFn: (payload) => apiService.recordDistribution(payload, user),
    onSuccess: () => {
      invalidateAll();
      pushToast({
        title: 'Distribution logged',
        description: 'Beneficiaries and meals served recorded.',
      });
    },
  });

  const toggleUserStatus = useMutation({
    mutationFn: (userId) => apiService.toggleUserStatus(userId, user?.name),
    onSuccess: () => {
      invalidateAll();
      pushToast({ title: 'User status updated' });
    },
  });

  const reviewNgoVerification = useMutation({
    mutationFn: (payload) =>
      apiService.reviewNgoVerification({ ...payload, actorName: user?.name }),
    onSuccess: () => {
      invalidateAll();
      pushToast({ title: 'NGO verification updated' });
    },
  });

  const resolveFlaggedDonation = useMutation({
    mutationFn: (payload) =>
      apiService.resolveFlaggedDonation({ ...payload, actorName: user?.name }),
    onSuccess: () => {
      invalidateAll();
      pushToast({ title: 'Flagged item resolved' });
    },
  });

  const markNotificationsRead = useMutation({
    mutationFn: () => apiService.markAllNotificationsRead(),
    onSuccess: () => qc.invalidateQueries({ queryKey: QUERY_KEYS.NOTIFICATIONS }),
  });

  const sendMessage = useMutation({
    mutationFn: (payload) =>
      apiService.sendMessage({
        ...payload,
        senderName: user?.name || 'Member',
        senderRole: user?.role || 'donor',
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: QUERY_KEYS.MESSAGES }),
  });

  const submitContactInquiry = useMutation({
    mutationFn: (payload) => apiService.submitContactInquiry(payload),
    onSuccess: () => {
      invalidateAll();
      pushToast({
        title: 'Message received',
        description: 'Your inquiry has been sent to the AnnSetu admin portal.',
      });
    },
    onError: (err) => pushToast({ title: 'Could not send message', description: err.message, tone: 'error' }),
  });

  const updateContactInquiry = useMutation({
    mutationFn: (payload) =>
      apiService.updateContactInquiry({ ...payload, actorName: user?.name }),
    onSuccess: () => {
      invalidateAll();
      pushToast({ title: 'Inquiry status updated' });
    },
  });

  return {
    createDonation,
    updateDonationStatus,
    createRequest,
    resolveRequest,
    acceptDelivery,
    verifyPickup,
    verifyDeliveryComplete,
    recordDistribution,
    toggleUserStatus,
    reviewNgoVerification,
    resolveFlaggedDonation,
    markNotificationsRead,
    sendMessage,
    submitContactInquiry,
    updateContactInquiry,
  };
}
