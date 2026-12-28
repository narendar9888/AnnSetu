import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  role: z.enum(['donor', 'ngo', 'volunteer', 'admin']).optional(),
});

export const registerSchema = z.object({
  role: z.enum(['donor', 'ngo', 'volunteer']),
  name: z.string().min(2, 'Full name is required'),
  email: z.string().email('Enter a valid email address'),
  phone: z.string().min(10, 'Enter a valid 10-digit phone number'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  organizationName: z.string().optional(),
  donorType: z.string().optional(),
  address: z.string().min(5, 'Address is required'),
  city: z.string().min(2, 'City is required'),
  registrationNumber: z.string().optional(),
  availabilityWindow: z.string().optional(),
  vehicleType: z.string().optional(),
});

export const forgotPasswordSchema = z.object({
  email: z.string().email('Enter a valid email address'),
});

export const resetPasswordSchema = z
  .object({
    password: z.string().min(8, 'Password must be at least 8 characters'),
    confirmPassword: z.string().min(8, 'Confirm your password'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

export const donationSchema = z.object({
  foodName: z.string().min(3, 'Food title must be at least 3 characters'),
  category: z.string().min(2, 'Select a category'),
  description: z.string().min(10, 'Provide brief food & allergen details'),
  quantity: z.coerce.number().positive('Quantity must be greater than 0'),
  unit: z.string().min(1, 'Select a unit'),
  foodType: z.enum(['veg', 'vegan', 'non-veg']),
  preparationTime: z.string().min(1, 'Preparation time is required'),
  expiryTime: z.string().min(1, 'Safe consumption deadline is required'),
  storageConditions: z.string().min(2, 'Select storage condition'),
  pickupAddress: z.string().min(5, 'Pickup address is required'),
  pickupInstructions: z.string().min(3, 'Add gate or kitchen pickup instructions'),
  lat: z.coerce.number().optional(),
  lng: z.coerce.number().optional(),
});

export const ngoRequestSchema = z.object({
  requestedQuantity: z.coerce.number().positive('Enter requested quantity'),
  pickupWindow: z.string().min(2, 'Specify preferred pickup window'),
  notes: z.string().optional(),
});

export const distributionSchema = z.object({
  donationTitle: z.string().min(2, 'Select or enter rescued batch'),
  quantityReceived: z.coerce.number().positive('Quantity received must be positive'),
  quantityDistributed: z.coerce.number().positive('Quantity distributed must be positive'),
  beneficiariesServed: z.coerce.number().int().positive('Beneficiaries count must be positive'),
  distributionDate: z.string().min(1, 'Date is required'),
  location: z.string().min(3, 'Distribution site is required'),
  notes: z.string().optional(),
});

export const contactSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Valid email required'),
  topic: z.string().min(2, 'Select a topic'),
  message: z.string().min(12, 'Please write at least 12 characters'),
});
