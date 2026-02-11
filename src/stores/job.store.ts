import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import type { Job, JobStatus } from '@/types';

interface JobStore {
  jobs: Job[];
  statusFilter: JobStatus | 'all';
  addJob: (job: Omit<Job, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateJob: (id: string, updates: Partial<Omit<Job, 'id' | 'createdAt'>>) => void;
  deleteJob: (id: string) => void;
  setStatusFilter: (filter: JobStatus | 'all') => void;
}

export const useJobStore = create<JobStore>()(
  persist(
    (set) => ({
      jobs: [],
      statusFilter: 'all',

      addJob: (jobData) => {
        const now = new Date().toISOString();
        const job: Job = {
          ...jobData,
          id: crypto.randomUUID(),
          createdAt: now,
          updatedAt: now,
        };
        set((state) => ({ jobs: [job, ...state.jobs] }));
      },

      updateJob: (id, updates) => {
        set((state) => ({
          jobs: state.jobs.map((job) =>
            job.id === id
              ? { ...job, ...updates, updatedAt: new Date().toISOString() }
              : job,
          ),
        }));
      },

      deleteJob: (id) => {
        set((state) => ({ jobs: state.jobs.filter((job) => job.id !== id) }));
      },

      setStatusFilter: (filter) => {
        set({ statusFilter: filter });
      },
    }),
    { name: 'job-tracker-jobs' },
  ),
);
