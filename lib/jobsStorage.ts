import { DEVHIRE_JOBS_KEY } from './storageKeys';
import type { Job } from '../types';

const isServer = typeof window === 'undefined';

function safeParse(raw: string | null): Job[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function getJobs(): Job[] {
  if (isServer) return [];
  const raw = window.localStorage.getItem(DEVHIRE_JOBS_KEY);
  return safeParse(raw);
}

export function saveJobs(jobs: Job[]): void {
  if (isServer) return;
  try {
    window.localStorage.setItem(DEVHIRE_JOBS_KEY, JSON.stringify(jobs));
  } catch {
    // ignore quota errors
  }
}

export function addJob(job: Job): Job[] {
  if (isServer) return [];
  const jobs = getJobs();
  const next = [...jobs, job];
  saveJobs(next);
  return next;
}

export function updateJob(id: string, data: Partial<Job>): Job[] {
  if (isServer) return [];
  const jobs = getJobs();
  const next = jobs.map((j) => (j.id === id ? { ...j, ...data, updatedAt: new Date().toISOString() } : j));
  saveJobs(next);
  return next;
}

export function deleteJob(id: string): Job[] {
  if (isServer) return [];
  const jobs = getJobs();
  const next = jobs.filter((j) => j.id !== id);
  saveJobs(next);
  return next;
}

export function clearJobs(): void {
  if (isServer) return;
  try {
    window.localStorage.removeItem(DEVHIRE_JOBS_KEY);
  } catch {
    // ignore
  }
}

export default {
  getJobs,
  saveJobs,
  addJob,
  updateJob,
  deleteJob,
  clearJobs,
};
