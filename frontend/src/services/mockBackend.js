import {
  SEED_AUDIT_LOGS,
  SEED_DELIVERIES,
  SEED_DISTRIBUTIONS,
  SEED_DONATIONS,
  SEED_MESSAGES,
  SEED_NOTIFICATIONS,
  SEED_REQUESTS,
  SEED_USERS,
} from './seedData';
import { estimateMeals, toKgEquivalent } from '@/utils/formatters';

const STORAGE_KEY = 'annsetu_db_v1';

function loadDb() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch {
    // Fallback to seed
  }
  const initial = {
    users: SEED_USERS,
    donations: SEED_DONATIONS,
    requests: SEED_REQUESTS,
    deliveries: SEED_DELIVERIES,
    distributions: SEED_DISTRIBUTIONS,
    notifications: SEED_NOTIFICATIONS,
    messages: SEED_MESSAGES,
    auditLogs: SEED_AUDIT_LOGS,
    contactInquiries: [
      {
        id: 'inq-1',
        name: 'Rohan Deshmukh',
        email: 'ops@greenleafhostels.in',
        topic: 'Donor Partnership',
        message: 'We run 4 student hostels in HSR Layout and want to list nightly dinner surplus.',
        status: 'open',
        adminNote: '',
        createdAt: new Date(Date.now() - 3 * 3600 * 1000).toISOString(),
      },
    ],
  };
  saveDb(initial);
  return initial;
}

function saveDb(db) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  } catch {
    // Ignore quota errors
  }
}

function uid(prefix) {
  return `${prefix}-${Math.random().toString(36).slice(2, 8)}`;
}

function randomOtp() {
  return String(Math.floor(1000 + Math.random() * 9000));
}

function pushNotification(db, payload) {
  db.notifications.unshift({
    id: uid('not'),
    read: false,
    createdAt: new Date().toISOString(),
    ...payload,
  });
}

const delay = (ms = 180) => new Promise((res) => setTimeout(res, ms));

export const mockApi = {
  async resetDemoData() {
    localStorage.removeItem(STORAGE_KEY);
    return loadDb();
  },

  // Auth
  async login({ email, role }) {
    await delay(200);
    const db = loadDb();
    let user = db.users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (!user && role) {
      user = db.users.find((u) => u.role === role);
    }
    if (!user) {
      throw new Error('No matching account found. Try a quick role sign-in or register.');
    }
    if (user.status === 'suspended') {
      throw new Error('This account has been suspended by an administrator.');
    }
    return {
      user,
      token: `fr-jwt-${user.id}-${Date.now()}`,
    };
  },

  async register(payload) {
    await delay(260);
    const db = loadDb();
    if (db.users.some((u) => u.email.toLowerCase() === payload.email.toLowerCase())) {
      throw new Error('An account with this email already exists.');
    }
    const newUser = {
      id: uid(`usr-${payload.role}`),
      ...payload,
      status: 'active',
      verified: payload.role !== 'ngo',
      verificationStatus: payload.role === 'ngo' ? 'pending' : 'verified',
      online: payload.role === 'volunteer',
      location: { lat: 12.9716, lng: 77.5946 },
      joinedAt: new Date().toISOString(),
      documents:
        payload.role === 'ngo'
          ? [
              {
                name: payload.documentName || 'NGO_Registration_Certificate.pdf',
                fileUrl: payload.documentUrl || '',
                status: 'Under Review',
              },
            ]
          : [],
    };
    db.users.unshift(newUser);
    if (payload.role === 'ngo') {
      pushNotification(db, {
        role: 'admin',
        title: 'New NGO verification submitted',
        message: `${payload.organizationName || payload.name} registered and awaits review.`,
        type: 'verification',
      });
    }
    saveDb(db);
    return {
      user: newUser,
      token: `fr-jwt-${newUser.id}-${Date.now()}`,
    };
  },

  // Public overview
  async getPublicSnapshot() {
    await delay(120);
    const db = loadDb();
    const totalKg = db.donations.reduce(
      (sum, d) => sum + toKgEquivalent(d.quantity, d.unit),
      1420
    );
    const totalMeals = db.distributions.reduce((s, d) => s + d.beneficiariesServed, 3680);
    return {
      stats: {
        totalFoodRescuedKg: Math.round(totalKg),
        mealsServed: totalMeals,
        activeDonors: db.users.filter((u) => u.role === 'donor').length + 42,
        verifiedNgos: db.users.filter((u) => u.role === 'ngo' && u.verified).length + 18,
        co2PreventedKg: Math.round(totalKg * 2.5),
      },
      featuredDonations: db.donations.filter((d) =>
        ['published', 'pending'].includes(d.status)
      ),
    };
  },

  // Donations
  async getDonations() {
    await delay(140);
    const db = loadDb();
    return db.donations;
  },

  async createDonation(payload, donorUser) {
    await delay(220);
    const db = loadDb();
    const newDonation = {
      id: uid('don'),
      donorId: donorUser.id,
      donorName: donorUser.organizationName || donorUser.name,
      donorType: donorUser.donorType || 'Partner Kitchen',
      foodName: payload.foodName,
      category: payload.category,
      description: payload.description,
      quantity: Number(payload.quantity),
      availableQuantity: Number(payload.quantity),
      unit: payload.unit,
      foodType: payload.foodType,
      preparationTime: payload.preparationTime,
      expiryTime: payload.expiryTime,
      storageConditions: payload.storageConditions,
      imageUrl:
        payload.imageUrl ||
        'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80',
      pickupAddress: payload.pickupAddress,
      pickupInstructions: payload.pickupInstructions,
      location: {
        lat: Number(payload.lat) || donorUser.location?.lat || 12.974,
        lng: Number(payload.lng) || donorUser.location?.lng || 77.612,
      },
      status: 'published',
      pickupOtp: randomOtp(),
      createdAt: new Date().toISOString(),
    };
    db.donations.unshift(newDonation);
    pushNotification(db, {
      role: 'ngo',
      title: 'New surplus food available',
      message: `${newDonation.donorName} published ${newDonation.quantity} ${newDonation.unit} of ${newDonation.foodName}.`,
      type: 'donation',
    });
    saveDb(db);
    return newDonation;
  },

  async updateDonationStatus({ id, status, flagReason }) {
    await delay(160);
    const db = loadDb();
    const target = db.donations.find((d) => d.id === id);
    if (!target) throw new Error('Donation not found');
    target.status = status;
    if (flagReason) target.flagReason = flagReason;
    saveDb(db);
    return target;
  },

  // Requests & Allocations
  async getRequests() {
    await delay(140);
    return loadDb().requests;
  },

  async createRequest({ donationId, requestedQuantity, pickupWindow, notes }, ngoUser) {
    await delay(200);
    const db = loadDb();
    const donation = db.donations.find((d) => d.id === donationId);
    if (!donation) throw new Error('Donation not found');
    if (Number(requestedQuantity) > Number(donation.availableQuantity)) {
      throw new Error(`Only ${donation.availableQuantity} ${donation.unit} remaining.`);
    }
    const req = {
      id: uid('req'),
      donationId,
      donationTitle: donation.foodName,
      donorId: donation.donorId,
      donorName: donation.donorName,
      ngoId: ngoUser.id,
      ngoName: ngoUser.organizationName || ngoUser.name,
      requestedQuantity: Number(requestedQuantity),
      allocatedQuantity: 0,
      unit: donation.unit,
      pickupWindow,
      notes: notes || '',
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    db.requests.unshift(req);
    if (donation.status === 'published') {
      donation.status = 'pending';
    }
    pushNotification(db, {
      role: 'donor',
      title: 'New NGO food request',
      message: `${req.ngoName} requested ${req.requestedQuantity} ${req.unit} of ${donation.foodName}.`,
      type: 'request',
    });
    saveDb(db);
    return req;
  },

  async resolveRequest({ requestId, action, allocatedQuantity }) {
    await delay(220);
    const db = loadDb();
    const req = db.requests.find((r) => r.id === requestId);
    if (!req) throw new Error('Request not found');
    const donation = db.donations.find((d) => d.id === req.donationId);
    const ngoUser = db.users.find((u) => u.id === req.ngoId);

    if (action === 'reject') {
      req.status = 'rejected';
      pushNotification(db, {
        role: 'ngo',
        title: 'Request declined',
        message: `${req.donorName} declined your request for ${req.donationTitle}.`,
        type: 'request',
      });
      saveDb(db);
      return req;
    }

    const alloc = Math.min(
      Number(allocatedQuantity || req.requestedQuantity),
      Number(donation?.availableQuantity ?? req.requestedQuantity)
    );
    req.allocatedQuantity = alloc;
    req.status = alloc < req.requestedQuantity ? 'partial' : 'approved';

    if (donation) {
      donation.availableQuantity = Math.max(0, Number(donation.availableQuantity) - alloc);
      donation.status = donation.availableQuantity === 0 ? 'allocated' : 'pending';
    }

    // Spawn volunteer pickup task
    const delivery = {
      id: uid('del'),
      donationId: req.donationId,
      requestId: req.id,
      foodName: req.donationTitle,
      quantity: alloc,
      unit: req.unit,
      donorId: req.donorId,
      donorName: req.donorName,
      donorAddress: donation?.pickupAddress || 'Partner Kitchen',
      donorLocation: donation?.location || { lat: 12.978, lng: 77.64 },
      ngoId: req.ngoId,
      ngoName: req.ngoName,
      ngoAddress: ngoUser?.address || 'NGO Shelter',
      ngoLocation: ngoUser?.location || { lat: 12.935, lng: 77.624 },
      volunteerId: null,
      volunteerName: null,
      volunteerLocation: null,
      distanceKm: 4.6,
      deadline: donation?.expiryTime || new Date(Date.now() + 4 * 3600 * 1000).toISOString(),
      pickupOtp: donation?.pickupOtp || randomOtp(),
      deliveryOtp: randomOtp(),
      status: 'available',
      pickupVerifiedAt: null,
      deliveredAt: null,
      proofImageUrl: null,
      createdAt: new Date().toISOString(),
    };
    db.deliveries.unshift(delivery);

    pushNotification(db, {
      role: 'ngo',
      title: 'Allocation approved',
      message: `${req.donorName} allocated ${alloc} ${req.unit} of ${req.donationTitle}. Volunteer dispatch opened.`,
      type: 'request',
    });
    pushNotification(db, {
      role: 'volunteer',
      title: 'New rescue pickup nearby',
      message: `${alloc} ${req.unit} ready at ${req.donorName} → ${req.ngoName}.`,
      type: 'delivery',
    });

    saveDb(db);
    return req;
  },

  // Deliveries
  async getDeliveries() {
    await delay(140);
    return loadDb().deliveries;
  },

  async acceptDelivery({ deliveryId }, volunteerUser) {
    await delay(180);
    const db = loadDb();
    const del = db.deliveries.find((d) => d.id === deliveryId);
    if (!del) throw new Error('Task not found');
    if (del.volunteerId && del.volunteerId !== volunteerUser.id) {
      throw new Error('This task was already accepted by another volunteer.');
    }
    del.volunteerId = volunteerUser.id;
    del.volunteerName = volunteerUser.name;
    del.volunteerLocation = volunteerUser.location || { lat: 12.96, lng: 77.63 };
    del.status = 'accepted';

    pushNotification(db, {
      role: 'donor',
      title: 'Volunteer assigned',
      message: `${volunteerUser.name} accepted pickup for ${del.foodName}.`,
      type: 'delivery',
    });
    saveDb(db);
    return del;
  },

  async verifyPickup({ deliveryId, otp }) {
    await delay(180);
    const db = loadDb();
    const del = db.deliveries.find((d) => d.id === deliveryId);
    if (!del) throw new Error('Delivery not found');
    if (String(otp).trim() !== String(del.pickupOtp)) {
      throw new Error('Invalid Pickup OTP. Please confirm the code with the donor.');
    }
    del.status = 'picked_up';
    del.pickupVerifiedAt = new Date().toISOString();
    const donation = db.donations.find((d) => d.id === del.donationId);
    if (donation) donation.status = 'in_transit';

    pushNotification(db, {
      role: 'ngo',
      title: 'Food collected & in transit',
      message: `${del.volunteerName} verified pickup for ${del.foodName} and is heading to your shelter.`,
      type: 'delivery',
    });
    saveDb(db);
    return del;
  },

  async verifyDeliveryComplete({ deliveryId, otp, proofImageUrl }) {
    await delay(200);
    const db = loadDb();
    const del = db.deliveries.find((d) => d.id === deliveryId);
    if (!del) throw new Error('Delivery not found');
    if (String(otp).trim() !== String(del.deliveryOtp)) {
      throw new Error('Invalid Delivery OTP. Please confirm the code with the NGO.');
    }
    del.status = 'delivered';
    del.deliveredAt = new Date().toISOString();
    del.proofImageUrl =
      proofImageUrl ||
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80';

    const donation = db.donations.find((d) => d.id === del.donationId);
    if (donation && donation.availableQuantity === 0) {
      donation.status = 'completed';
    }

    const volunteer = db.users.find((u) => u.id === del.volunteerId);
    if (volunteer) {
      volunteer.totalDistanceKm = Math.round(((volunteer.totalDistanceKm || 0) + del.distanceKm) * 10) / 10;
      volunteer.totalDeliveredKg = Math.round((volunteer.totalDeliveredKg || 0) + toKgEquivalent(del.quantity, del.unit));
      volunteer.completedTasksCount = (volunteer.completedTasksCount || 0) + 1;
    }

    pushNotification(db, {
      role: 'donor',
      title: 'Rescue delivery completed',
      message: `${del.foodName} safely delivered to ${del.ngoName} (${estimateMeals(del.quantity, del.unit)} meals).`,
      type: 'delivery',
    });
    saveDb(db);
    return del;
  },

  // Distributions
  async getDistributions() {
    await delay(130);
    return loadDb().distributions;
  },

  async recordDistribution(payload, ngoUser) {
    await delay(200);
    const db = loadDb();
    const entry = {
      id: uid('dist'),
      ngoId: ngoUser.id,
      ngoName: ngoUser.organizationName || ngoUser.name,
      ...payload,
      createdAt: new Date().toISOString(),
    };
    db.distributions.unshift(entry);
    pushNotification(db, {
      role: 'admin',
      title: 'Distribution impact logged',
      message: `${entry.ngoName} served ${entry.beneficiariesServed} beneficiaries.`,
      type: 'impact',
    });
    saveDb(db);
    return entry;
  },

  // Admin & Users
  async getUsers() {
    await delay(130);
    return loadDb().users;
  },

  async toggleUserStatus({ userId, actorName }) {
    await delay(160);
    const db = loadDb();
    const user = db.users.find((u) => u.id === userId);
    if (!user) throw new Error('User not found');
    user.status = user.status === 'active' ? 'suspended' : 'active';
    db.auditLogs.unshift({
      id: uid('aud'),
      actor: actorName || 'Admin',
      action: user.status === 'suspended' ? 'User Suspended' : 'User Reactivated',
      target: `${user.organizationName || user.name} (${user.email})`,
      details: `Account status changed to ${user.status}.`,
      severity: user.status === 'suspended' ? 'warning' : 'info',
      createdAt: new Date().toISOString(),
    });
    saveDb(db);
    return user;
  },

  async reviewNgoVerification({ userId, decision, note, actorName }) {
    await delay(180);
    const db = loadDb();
    const ngo = db.users.find((u) => u.id === userId);
    if (!ngo) throw new Error('NGO account not found');
    ngo.verificationStatus = decision;
    ngo.verified = decision === 'verified';
    if (ngo.documents?.length) {
      ngo.documents = ngo.documents.map((d) => ({
        ...d,
        status: decision === 'verified' ? 'Verified' : decision === 'more_info' ? 'Action Needed' : 'Rejected',
      }));
    }
    db.auditLogs.unshift({
      id: uid('aud'),
      actor: actorName || 'Admin',
      action: `NGO Verification: ${decision}`,
      target: ngo.organizationName || ngo.name,
      details: note || `Updated verification state to ${decision}.`,
      severity: decision === 'rejected' ? 'warning' : 'info',
      createdAt: new Date().toISOString(),
    });
    pushNotification(db, {
      role: 'ngo',
      title: 'Verification status updated',
      message: `${ngo.organizationName}: status is now ${decision}.`,
      type: 'verification',
    });
    saveDb(db);
    return ngo;
  },

  async resolveFlaggedDonation({ donationId, decision, actorName }) {
    await delay(160);
    const db = loadDb();
    const donation = db.donations.find((d) => d.id === donationId);
    if (!donation) throw new Error('Donation not found');
    donation.status = decision === 'restore' ? 'published' : 'cancelled';
    db.auditLogs.unshift({
      id: uid('aud'),
      actor: actorName || 'Admin',
      action: decision === 'restore' ? 'Flagged Donation Cleared' : 'Donation Removed',
      target: donation.foodName,
      details: decision === 'restore' ? 'Safety review cleared; re-published.' : 'Removed due to safety variance.',
      severity: decision === 'restore' ? 'info' : 'warning',
      createdAt: new Date().toISOString(),
    });
    saveDb(db);
    return donation;
  },

  async getAuditLogs() {
    await delay(110);
    return loadDb().auditLogs;
  },

  // Notifications & Chat
  async getNotifications() {
    await delay(100);
    return loadDb().notifications;
  },

  async markAllNotificationsRead() {
    const db = loadDb();
    db.notifications = db.notifications.map((n) => ({ ...n, read: true }));
    saveDb(db);
    return db.notifications;
  },

  async getMessages() {
    await delay(90);
    return loadDb().messages;
  },

  async sendMessage({ channel, senderName, senderRole, text }) {
    await delay(120);
    const db = loadDb();
    const msg = {
      id: uid('msg'),
      channel,
      senderName,
      senderRole,
      text,
      createdAt: new Date().toISOString(),
    };
    db.messages.push(msg);
    saveDb(db);
    return msg;
  },

  // Contact Inquiries
  async submitContactInquiry(payload) {
    await delay(180);
    const db = loadDb();
    const inquiry = {
      id: uid('inq'),
      ...payload,
      status: 'open',
      adminNote: '',
      createdAt: new Date().toISOString(),
    };
    db.contactInquiries = [inquiry, ...(db.contactInquiries || [])];
    pushNotification(db, {
      role: 'admin',
      title: `New inquiry: ${inquiry.topic}`,
      message: `${inquiry.name} (${inquiry.email}) submitted a contact support message.`,
      type: 'verification',
    });
    saveDb(db);
    return inquiry;
  },

  async getContactInquiries() {
    await delay(100);
    return loadDb().contactInquiries || [];
  },

  async updateContactInquiry({ id, status, adminNote, actorName }) {
    await delay(150);
    const db = loadDb();
    const target = (db.contactInquiries || []).find((i) => i.id === id);
    if (!target) throw new Error('Inquiry not found');
    target.status = status;
    if (adminNote !== undefined) target.adminNote = adminNote;
    db.auditLogs.unshift({
      id: uid('aud'),
      actor: actorName || 'Admin',
      action: `Support Inquiry ${status}`,
      target: `${target.name} (${target.topic})`,
      details: adminNote || `Inquiry marked ${status}.`,
      severity: 'info',
      createdAt: new Date().toISOString(),
    });
    saveDb(db);
    return target;
  },
};
