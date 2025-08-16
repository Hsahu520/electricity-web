import axios from 'axios';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE ?? 'http://localhost:8080',
});

export type Profile = { id: string; userId: string; name: string; createdAt: string };

export async function health() {
  const { data } = await api.get('/api/health');
  return data;
}

export async function listProfiles() {
  const { data } = await api.get<Profile[]>('/api/profiles');
  return data;
}

export async function createProfile(name: string) {
  const { data } = await api.post<Profile>('/api/profiles', { name });
  return data;
}