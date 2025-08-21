import { z } from 'zod';
import crypto from 'crypto';

// A/B Testing Utilities
export function generateDeterministicVariant(userId: string): 'A' | 'B' {
  // Create a deterministic hash based on user ID
  const hash = crypto.createHash('sha256').update(userId).digest('hex');
  const hashNumber = parseInt(hash.substring(0, 8), 16);
  
  // Return A or B based on the hash (50/50 split)
  return hashNumber % 2 === 0 ? 'A' : 'B';
}

// Validation Schemas
export const cancelReasonSchema = z.object({
  reason: z.string().min(1, 'Please select a reason').max(500, 'Reason must be less than 500 characters'),
  otherReason: z.string().optional()
});

export const cancelUpdateSchema = z.object({
  acceptedDownsell: z.boolean()
});

// Security Utilities
export function sanitizeInput(input: string): string {
  return input
    .replace(/[<>]/g, '') // Remove < and > to prevent XSS
    .trim();
}

export function validateOrigin(origin: string | null): boolean {
  if (!origin) return false;
  
  const allowedOrigins = [
    'http://localhost:3000',
    'http://127.0.0.1:3000',
    'https://yourdomain.com' // Add your production domain
  ];
  
  return allowedOrigins.includes(origin);
}

// Price Utilities
export function formatPrice(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}

export function calculateDiscountedPrice(originalPrice: number): number {
  return Math.max(originalPrice - 1000, 0); // $10 off, minimum $0
}

// Mock User Data (for development)
export const mockUser = {
  id: '550e8400-e29b-41d4-a716-446655440001',
  email: 'user@example.com'
};
