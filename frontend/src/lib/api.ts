import axios from 'axios';
import type {
  Property,
  PropertyListItem,
  PropertyFilters,
  PropertyCreateInput,
  LocationTree,
  Location,
  Agent,
  AgentCreateInput,
  EnquiryInput,
  Enquiry,
  PropertySubmission,
  PropertySubmissionInput,
  BlogPost,
  BlogPostCreateInput,
  LoginInput,
  AuthResponse,
  SiteSettings,
  PaginatedResponse,
  DashboardStats,
  CategoryCount,
  LocationCount,
  Amenity,
} from './types';

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5186/api',
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('mahir_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && typeof window !== 'undefined') {
      localStorage.removeItem('mahir_token');
      if (!window.location.pathname.startsWith('/admin/login')) {
        window.location.href = '/admin/login';
      }
    }
    return Promise.reject(error);
  }
);

// ===== Properties =====
export const propertiesApi = {
  getAll: (filters?: PropertyFilters) =>
    api.get<PaginatedResponse<PropertyListItem>>('/properties', { params: filters }).then((r) => r.data),

  getById: (id: number) =>
    api.get<Property>(`/properties/${id}`).then((r) => r.data),

  getBySlug: (slug: string) =>
    api.get<Property>(`/properties/slug/${slug}`).then((r) => r.data),

  getFeatured: (count = 8) =>
    api.get<PropertyListItem[]>('/properties/featured', { params: { count } }).then((r) => r.data),

  getRelated: (id: number, count = 4) =>
    api.get<PropertyListItem[]>(`/properties/related/${id}`, { params: { count } }).then((r) => r.data),

  getByAgent: (agentId: number) =>
    api.get<PropertyListItem[]>(`/properties/agent/${agentId}`).then((r) => r.data),

  getCountsByLocation: () =>
    api.get<LocationCount[]>('/properties/counts/by-location').then((r) => r.data),

  getCountsByCategory: () =>
    api.get<CategoryCount[]>('/properties/counts/by-category').then((r) => r.data),

  create: (data: PropertyCreateInput) =>
    api.post<Property>('/properties', data).then((r) => r.data),

  update: (id: number, data: Partial<PropertyCreateInput>) =>
    api.put<Property>(`/properties/${id}`, data).then((r) => r.data),

  delete: (id: number) =>
    api.delete(`/properties/${id}`).then((r) => r.data),
};

// ===== Locations =====
export const locationsApi = {
  getAll: () =>
    api.get<Location[]>('/locations').then((r) => r.data),

  getTree: () =>
    api.get<LocationTree[]>('/locations/tree').then((r) => r.data),

  getChildren: (parentId: number) =>
    api.get<Location[]>(`/locations/${parentId}/children`).then((r) => r.data),

  getBySlug: (slug: string) =>
    api.get<Location>(`/locations/slug/${slug}`).then((r) => r.data),

  getByType: (type: string) =>
    api.get<Location[]>(`/locations/type/${type}`).then((r) => r.data),

  create: (data: Partial<Location>) =>
    api.post<Location>('/locations', data).then((r) => r.data),
};

// ===== Agents =====
export const agentsApi = {
  getAll: () =>
    api.get<Agent[]>('/agents').then((r) => r.data),

  getById: (id: number) =>
    api.get<Agent>(`/agents/${id}`).then((r) => r.data),

  create: (data: AgentCreateInput) =>
    api.post<Agent>('/agents', data).then((r) => r.data),

  update: (id: number, data: Partial<AgentCreateInput>) =>
    api.put<Agent>(`/agents/${id}`, data).then((r) => r.data),

  delete: (id: number) =>
    api.delete(`/agents/${id}`).then((r) => r.data),
};

// ===== Enquiries =====
export const enquiriesApi = {
  create: (data: EnquiryInput) =>
    api.post<Enquiry>('/enquiries', data).then((r) => r.data),

  getAll: (params?: { type?: string; status?: string; page?: number; pageSize?: number }) =>
    api.get<PaginatedResponse<Enquiry>>('/enquiries', { params }).then((r) => r.data),

  getById: (id: number) =>
    api.get<Enquiry>(`/enquiries/${id}`).then((r) => r.data),

  updateStatus: (id: number, status: string) =>
    api.put(`/enquiries/${id}/status`, { status }).then((r) => r.data),
};

// ===== Submissions =====
export const submissionsApi = {
  create: (data: PropertySubmissionInput) =>
    api.post<PropertySubmission>('/submissions', data).then((r) => r.data),

  getAll: (params?: { status?: string; page?: number; pageSize?: number }) =>
    api.get<PaginatedResponse<PropertySubmission>>('/submissions', { params }).then((r) => r.data),

  updateStatus: (id: number, status: string, notes?: string) =>
    api.put(`/submissions/${id}/status`, { status, adminNotes: notes }).then((r) => r.data),

  approve: (id: number) =>
    api.post(`/submissions/${id}/approve`).then((r) => r.data),
};

// ===== Blog =====
export const blogApi = {
  getAll: (params?: { category?: string; page?: number; pageSize?: number }) =>
    api.get<PaginatedResponse<BlogPost>>('/blog', { params }).then((r) => r.data),

  getBySlug: (slug: string) =>
    api.get<BlogPost>(`/blog/${slug}`).then((r) => r.data),

  getByCategory: (category: string) =>
    api.get<BlogPost[]>(`/blog/category/${category}`).then((r) => r.data),

  create: (data: BlogPostCreateInput) =>
    api.post<BlogPost>('/blog', data).then((r) => r.data),

  update: (id: number, data: Partial<BlogPostCreateInput>) =>
    api.put<BlogPost>(`/blog/${id}`, data).then((r) => r.data),

  delete: (id: number) =>
    api.delete(`/blog/${id}`).then((r) => r.data),
};

// ===== Auth =====
export const authApi = {
  login: (data: LoginInput) =>
    api.post<AuthResponse>('/auth/login', data).then((r) => r.data),

  register: (data: { email: string; password: string; firstName: string; lastName: string }) =>
    api.post('/auth/register', data).then((r) => r.data),

  getMe: () =>
    api.get<{ user: import('./types').User }>('/auth/me').then((r) => r.data),
};

// ===== Settings =====
export const settingsApi = {
  get: () =>
    api.get<SiteSettings>('/settings').then((r) => r.data),

  update: (data: Partial<SiteSettings>) =>
    api.put<SiteSettings>('/settings', data).then((r) => r.data),
};

// ===== Media =====
export const mediaApi = {
  upload: (file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post<{ url: string; thumbnailUrl: string }>('/media/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }).then((r) => r.data);
  },

  delete: (filename: string) =>
    api.delete(`/media/${filename}`).then((r) => r.data),
};

// ===== Dashboard =====
export const dashboardApi = {
  getStats: () =>
    api.get<DashboardStats>('/dashboard/stats').then((r) => r.data),
};

// ===== Amenities =====
export const amenitiesApi = {
  getAll: () =>
    api.get<Amenity[]>('/amenities').then((r) => r.data),
};

export default api;
