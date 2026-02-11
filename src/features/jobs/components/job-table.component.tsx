import type { ReactNode } from 'react';

import type { Job } from '@/types';
import { useJobStore } from '@/stores';
import { JobRow } from './job-row.component';

interface Props {
  onEdit: (job: Job) => void;
}

export const JobTable = ({ onEdit }: Props): ReactNode => {
  const jobs = useJobStore((s) => s.jobs);
  const statusFilter = useJobStore((s) => s.statusFilter);
  const deleteJob = useJobStore((s) => s.deleteJob);

  const filteredJobs =
    statusFilter === 'all' ? jobs : jobs.filter((job) => job.status === statusFilter);

  if (jobs.length === 0) {
    return (
      <div className="rounded-lg border border-gray-800 p-12 text-center text-gray-500">
        No jobs yet. Click "Add Job" to get started.
      </div>
    );
  }

  if (filteredJobs.length === 0) {
    return (
      <div className="rounded-lg border border-gray-800 p-12 text-center text-gray-500">
        No jobs match this filter.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-gray-800">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-gray-800 bg-gray-900 text-xs uppercase tracking-wider text-gray-400">
          <tr>
            <th className="px-4 py-3">Company</th>
            <th className="px-4 py-3">Role</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3">Date Applied</th>
            <th className="px-4 py-3">Link</th>
            <th className="px-4 py-3">Notes</th>
            <th className="px-4 py-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredJobs.map((job) => (
            <JobRow key={job.id} job={job} onEdit={onEdit} onDelete={deleteJob} />
          ))}
        </tbody>
      </table>
    </div>
  );
};
