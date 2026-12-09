import axios from 'axios';
import supabase from './supabase';
import type { Company, Opportunity, UserProfile } from '../types';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'https://careersync-q6mp.onrender.com/api',
  headers: { 'Content-Type': 'application/json' },
});

// Supabase persists and refreshes the session. Attach its current access token to API calls.
api.interceptors.request.use(async (config) => {
  if (supabase) {
    const { data: { session } } = await supabase.auth.getSession();
    if (session?.access_token) {
      config.headers.Authorization = `Bearer ${session.access_token}`;
    }
  }
  return config;
});


export function errorMessage(e: unknown, fallback: string): string {
  const err = e as { response?: { data?: { message?: string } }; message?: string };
  if (err?.response?.data?.message) return err.response.data.message;
  if (err?.message === 'Network Error') return 'Cannot reach the server. Check that the backend is running and CORS allows this origin.';
  return fallback;
}

export const getMyCompanies = async () => (await api.get<Company[]>('/companies')).data;
export const addCompanies = async (companyIds: number[]) =>
  (await api.post<Company[]>('/companies', { companyIds })).data;
export const deleteCompany = async (id: number) => api.delete(`/companies/${id}`);
export const getOpportunities = async () => (await api.get<Opportunity[]>('/opportunities')).data;
export const getMyProfile = async () => (await api.get<UserProfile>('/users/me')).data;

const availableCompaniesPath = import.meta.env.VITE_AVAILABLE_COMPANIES_PATH || '/companies/available';
export const getAvailableCompanies = async () => (await api.get<Company[]>(availableCompaniesPath)).data;

export default api;
