// Type definitions for Django backend API integration

export interface Sermon {
  id: string;
  title: string;
  preacher: string;
  date: string;
  duration: string;
  description: string;
  videoUrl?: string;
  audioUrl?: string;
  transcript?: string;
  thumbnail?: string;
  tags: string[];
  series?: string;
}

export interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  imageUrl?: string;
  category: 'service' | 'prayer' | 'youth' | 'outreach' | 'special';
  requiresRegistration: boolean;
  availableSpots?: number;
}

export interface EventRegistration {
  eventId: string;
  name: string;
  email: string;
  phone: string;
  numberOfAttendees: number;
}

export interface DonationRecord {
  id: string;
  userId: string;
  amount: number;
  currency: string;
  date: string;
  purpose: 'tithe' | 'offering' | 'special' | 'missions';
  paymentMethod: string;
  status: 'pending' | 'completed' | 'failed';
}

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  membershipStatus: 'visitor' | 'member' | 'leader';
  joinDate: string;
}

export interface Ministry {
  id: string;
  name: string;
  description: string;
  leader: string;
  meetingTime?: string;
  imageUrl?: string;
  contactEmail?: string;
}

// API Response wrapper
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Pagination
export interface PaginatedResponse<T> {
  results: T[];
  count: number;
  next: string | null;
  previous: string | null;
}
