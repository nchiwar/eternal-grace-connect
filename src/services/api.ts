// API service layer - Configure these endpoints to point to your Django backend

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

// Helper function for API calls
async function apiCall<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.statusText}`);
  }

  return response.json();
}

// Authentication token management
export const setAuthToken = (token: string) => {
  localStorage.setItem('authToken', token);
};

export const getAuthToken = () => {
  return localStorage.getItem('authToken');
};

export const clearAuthToken = () => {
  localStorage.removeItem('authToken');
};

// Helper to add auth header
const authHeaders = () => {
  const token = getAuthToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
};

// Sermons API
export const sermonsApi = {
  getAll: (params?: { search?: string; page?: number }) => 
    apiCall(`/sermons/`, { 
      method: 'GET',
      // Add query params as needed
    }),
  
  getById: (id: string) => 
    apiCall(`/sermons/${id}/`, { method: 'GET' }),
  
  search: (query: string) => 
    apiCall(`/sermons/search/?q=${query}`, { method: 'GET' }),
};

// Events API
export const eventsApi = {
  getAll: () => 
    apiCall(`/events/`, { method: 'GET' }),
  
  getById: (id: string) => 
    apiCall(`/events/${id}/`, { method: 'GET' }),
  
  register: (data: any) => 
    apiCall(`/events/register/`, {
      method: 'POST',
      body: JSON.stringify(data),
    }),
};

// Donations/Giving API
export const givingApi = {
  createDonation: (data: any) => 
    apiCall(`/donations/`, {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify(data),
    }),
  
  getUserDonations: () => 
    apiCall(`/donations/my-history/`, {
      method: 'GET',
      headers: authHeaders(),
    }),
};

// User/Member API
export const userApi = {
  login: (email: string, password: string) => 
    apiCall(`/auth/login/`, {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  
  register: (data: any) => 
    apiCall(`/auth/register/`, {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  
  getProfile: () => 
    apiCall(`/users/profile/`, {
      method: 'GET',
      headers: authHeaders(),
    }),
  
  updateProfile: (data: any) => 
    apiCall(`/users/profile/`, {
      method: 'PATCH',
      headers: authHeaders(),
      body: JSON.stringify(data),
    }),
};

// Ministries API
export const ministriesApi = {
  getAll: () => 
    apiCall(`/ministries/`, { method: 'GET' }),
  
  getById: (id: string) => 
    apiCall(`/ministries/${id}/`, { method: 'GET' }),
};

export default {
  sermons: sermonsApi,
  events: eventsApi,
  giving: givingApi,
  user: userApi,
  ministries: ministriesApi,
};
