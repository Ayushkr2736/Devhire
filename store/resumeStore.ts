import { create } from 'zustand';
import { v4 as uuidv4 } from 'uuid';
import type { Resume } from '../types';
import { getResumes, addResume as storageAddResume, deleteResume as storageDeleteResume } from '../lib/resumeStorage';

type ResumeState = {
  resumes: Resume[];
  selectedResumeId: string | null;
  loadResumes: () => void;
  addNewResume: (rawText: string, name: string) => void;
  deleteResume: (id: string) => void;
  selectResume: (id: string | null) => void;
};

function parseResume(rawText: string) {
  const lines = rawText.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);

  // extract skills from a "Skills:" line if present
  const skillsLine = lines.find((l) => /^(skills|technical skills|skills & abilities)[:\-]/i.test(l));
  let skills: string[] = [];
  if (skillsLine) {
    const parts = skillsLine.split(/[:\-]/).slice(1).join('').trim();
    skills = parts.split(/,|;|\||·/).map((s) => s.trim()).filter(Boolean);
  } else {
    const skillCandidates = lines.filter((l) => /\b(JavaScript|TypeScript|React|Node|Python|Java|SQL|AWS|Docker|Kubernetes)\b/i.test(l));
    skills = Array.from(new Set(skillCandidates.join(',').split(/,|;|\||\s+\/\s+/).map(s => s.trim()).filter(Boolean)));
  }

  // projects: look for "Projects:" section or lines mentioning "project"
  const projIndex = lines.findIndex((l) => /^projects?[:\-]/i.test(l));
  let projects: string[] = [];
  if (projIndex >= 0) {
    for (let i = projIndex + 1; i < lines.length; i++) {
      const l = lines[i];
      if (/^[A-Za-z ]+[:\-]/.test(l)) break;
      if (/project/i.test(l) || /^[-*]/.test(l)) projects.push(l.replace(/^[-*]\s*/, ''));
    }
  } else {
    projects = lines.filter((l) => /project/i.test(l)).slice(0, 5);
  }

  // experience: look for "Experience:" section or role-like lines
  const expIndex = lines.findIndex((l) => /^experience[:\-]/i.test(l));
  let experience: string[] = [];
  if (expIndex >= 0) {
    for (let i = expIndex + 1; i < lines.length; i++) {
      const l = lines[i];
      if (/^[A-Za-z ]+[:\-]/.test(l)) break;
      experience.push(l);
    }
  } else {
    experience = lines.filter((l) => /\b(developer|engineer|manager|intern|consultant|analyst|lead)\b/i).slice(0, 6);
  }

  // optional contact extractions
  const emailMatch = rawText.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
  const phoneMatch = rawText.match(/(\+?\d[\d\s().-]{6,}\d)/);

  return {
    skills,
    projects,
    experience,
    email: emailMatch ? emailMatch[0] : undefined,
    phone: phoneMatch ? phoneMatch[0] : undefined,
  };
}

export const useResumeStore = create<ResumeState>((set, get) => ({
  resumes: [],
  selectedResumeId: null,
  loadResumes() {
    const resumes = getResumes();
    set({ resumes });
  },
  addNewResume(rawText, name) {
    const id = uuidv4();
    const now = new Date().toISOString();
    const parsed = parseResume(rawText);
    const resume: Resume = {
      id,
      name,
      email: parsed.email,
      phone: parsed.phone,
      skills: parsed.skills,
      projects: parsed.projects,
      experience: parsed.experience,
      rawText,
      createdAt: now,
    } as Resume;
    const next = storageAddResume(resume);
    set({ resumes: next });
  },
  deleteResume(id) {
    const next = storageDeleteResume(id);
    set((state) => ({ resumes: next, selectedResumeId: state.selectedResumeId === id ? null : state.selectedResumeId }));
  },
  selectResume(id) {
    set({ selectedResumeId: id });
  },
}));

export default useResumeStore;
