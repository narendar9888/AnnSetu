import { axiosClient } from './axiosClient';
import { mockApi } from './mockBackend';
import { ENV } from '@/config/env';

async function withFallback(remoteFn, localFn) {
  if (import.meta.env.VITE_USE_MOCK_BACKEND === 'true') {
    return localFn();
  }
  try {
    return await remoteFn();
  } catch (err) {
    if (err.isNetworkUnavailable && ENV.USE_MOCK_BACKEND) {
      return localFn();
    }
    throw err;
  }
}

export const apiService = {
  login: (payload) =>
    withFallback(
      () => axiosClient.post('/auth/login', payload),
      () => mockApi.login(payload)
    ),

  register: (payload) =>
    withFallback(
      () => axiosClient.post('/auth/register', payload),
      () => mockApi.register(payload)
    ),

  getPublicSnapshot: () =>
    withFallback(
      () => axiosClient.get('/public/snapshot'),
      () => mockApi.getPublicSnapshot()
    ),

  getDonations: () =>
    withFallback(
      async () => (await axiosClient.get('/donations')).data,
      () => mockApi.getDonations()
    ),

  createDonation: (payload, user) =>
    withFallback(
      async () => (await axiosClient.post('/donations', payload)).data,
      () => mockApi.createDonation(payload, user)
    ),

  updateDonationStatus: ({ id, status, flagReason }) =>
    withFallback(
      async () => (await axiosClient.patch(`/donations/${id}/status`, { status, flagReason })).data,
      () => mockApi.updateDonationStatus({ id, status, flagReason })
    ),

  getRequests: () =>
    withFallback(
      async () => (await axiosClient.get('/requests')).data,
      () => mockApi.getRequests()
    ),

  createRequest: (payload, user) =>
    withFallback(
      async () => (await axiosClient.post('/requests', payload)).data,
      () => mockApi.createRequest(payload, user)
    ),

  resolveRequest: ({ requestId, action, allocatedQuantity }) =>
    withFallback(
      async () =>
        (await axiosClient.patch(`/requests/${requestId}/resolve`, { action, allocatedQuantity })).data,
      () => mockApi.resolveRequest({ requestId, action, allocatedQuantity })
    ),

  getDeliveries: () =>
    withFallback(
      async () => (await axiosClient.get('/deliveries')).data,
      () => mockApi.getDeliveries()
    ),

  acceptDelivery: ({ deliveryId }, user) =>
    withFallback(
      async () => (await axiosClient.post(`/deliveries/${deliveryId}/accept`)).data,
      () => mockApi.acceptDelivery({ deliveryId }, user)
    ),

  verifyPickup: ({ deliveryId, otp }) =>
    withFallback(
      async () => (await axiosClient.post(`/deliveries/${deliveryId}/verify-pickup`, { otp })).data,
      () => mockApi.verifyPickup({ deliveryId, otp })
    ),

  verifyDeliveryComplete: ({ deliveryId, otp, proofImageUrl }) =>
    withFallback(
      async () =>
        (await axiosClient.post(`/deliveries/${deliveryId}/complete`, { otp, proofImageUrl })).data,
      () => mockApi.verifyDeliveryComplete({ deliveryId, otp, proofImageUrl })
    ),

  getDistributions: () =>
    withFallback(
      async () => (await axiosClient.get('/distributions')).data,
      () => mockApi.getDistributions()
    ),

  recordDistribution: (payload, user) =>
    withFallback(
      async () => (await axiosClient.post('/distributions', payload)).data,
      () => mockApi.recordDistribution(payload, user)
    ),

  getUsers: () =>
    withFallback(
      async () => (await axiosClient.get('/admin/users')).data,
      () => mockApi.getUsers()
    ),

  toggleUserStatus: (userId, actorName) =>
    withFallback(
      async () => (await axiosClient.patch(`/admin/users/${userId}/toggle-status`)).data,
      () => mockApi.toggleUserStatus({ userId, actorName })
    ),

  reviewNgoVerification: ({ userId, decision, note, actorName }) =>
    withFallback(
      async () =>
        (await axiosClient.patch(`/admin/verifications/${userId}`, { decision, note })).data,
      () => mockApi.reviewNgoVerification({ userId, decision, note, actorName })
    ),

  resolveFlaggedDonation: ({ donationId, decision, actorName }) =>
    withFallback(
      async () =>
        (await axiosClient.patch(`/admin/donations/${donationId}/resolve`, { decision })).data,
      () => mockApi.resolveFlaggedDonation({ donationId, decision, actorName })
    ),

  getAuditLogs: () =>
    withFallback(
      async () => (await axiosClient.get('/admin/audit-logs')).data,
      () => mockApi.getAuditLogs()
    ),

  getNotifications: () =>
    withFallback(
      async () => (await axiosClient.get('/notifications')).data,
      () => mockApi.getNotifications()
    ),

  markAllNotificationsRead: () =>
    withFallback(
      async () => (await axiosClient.patch('/notifications/read-all')).data,
      () => mockApi.markAllNotificationsRead()
    ),

  getMessages: () =>
    withFallback(
      async () => (await axiosClient.get('/messages')).data,
      () => mockApi.getMessages()
    ),

  sendMessage: (payload) =>
    withFallback(
      async () => (await axiosClient.post('/messages', payload)).data,
      () => mockApi.sendMessage(payload)
    ),

  submitContactInquiry: (payload) =>
    withFallback(
      async () => (await axiosClient.post('/contact', payload)).data,
      () => mockApi.submitContactInquiry(payload)
    ),

  getContactInquiries: () =>
    withFallback(
      async () => (await axiosClient.get('/admin/inquiries')).data,
      () => mockApi.getContactInquiries()
    ),

  updateContactInquiry: ({ id, status, adminNote, actorName }) =>
    withFallback(
      async () =>
        (await axiosClient.patch(`/admin/inquiries/${id}`, { status, adminNote })).data,
      () => mockApi.updateContactInquiry({ id, status, adminNote, actorName })
    ),
};
