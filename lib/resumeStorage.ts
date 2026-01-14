import { DEVHIRE_RESUMES_KEY } from './storageKeys';
import type { Resume } from '../types';

const isServer = typeof window === 'undefined';

function safeParse(raw: string | null): Resume[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function getResumes(): Resume[] {
  if (isServer) return [];
  const raw = window.localStorage.getItem(DEVHIRE_RESUMES_KEY);
  return safeParse(raw);
}

export function saveResumes(resumes: Resume[]): void {
  if (isServer) return;
  try {
    window.localStorage.setItem(DEVHIRE_RESUMES_KEY, JSON.stringify(resumes));
  } catch {
    // ignore
  }
}

export function addResume(resume: Resume): Resume[] {
  if (isServer) return [];
  const current = getResumes();
  const next = [...current, resume];
  saveResumes(next);
  return next;
}

export function deleteResume(id: string): Resume[] {
  if (isServer) return [];
  const current = getResumes();
  const next = current.filter((r) => r.id !== id);
  saveResumes(next);
  return next;
}

export default {
  getResumes,
  saveResumes,
  addResume,
  deleteResume,
};
