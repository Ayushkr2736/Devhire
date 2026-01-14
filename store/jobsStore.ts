import { create } from 'zustand';
import { v4 as uuidv4 } from 'uuid';
import type { Job } from '../types';
import { getJobs, saveJobs, addJob as storageAddJob, updateJob as storageUpdateJob, deleteJob as storageDeleteJob, clearJobs } from '../lib/jobsStorage';

type JobsState = {
  jobs: Job[];
  loading: boolean;
  loadJobs: () => void;
  addNewJob: (data: Omit<Job, 'id' | 'createdAt' | 'updatedAt'>) => void;
  editJob: (id: string, updates: Partial<Job>) => void;
  removeJob: (id: string) => void;
  clearAllJobs: () => void;
};

export const useJobsStore = create<JobsState>((set, get) => ({
  jobs: [],
  loading: false,
  loadJobs() {
    set({ loading: true });
    const jobs = getJobs();
    set({ jobs, loading: false });
  },
  addNewJob(data) {
    const id = uuidv4();
    const now = new Date().toISOString();
    const job: Job = { ...data, id, createdAt: now, updatedAt: now } as Job;
    const next = storageAddJob(job);
    set({ jobs: next });
  },
  editJob(id, updates) {
    const next = storageUpdateJob(id, updates);
    set({ jobs: next });
  },
  removeJob(id) {
    const next = storageDeleteJob(id);
    set({ jobs: next });
  },
  clearAllJobs() {
    clearJobs();
    set({ jobs: [] });
  },
}));

export default useJobsStore;
