import { useState, type ReactNode } from 'react';

import type { Job } from '@/types';
import { StatusFilter, JobTable, JobFormModal, CsvExportButton } from '@/features';

export const DashboardPage = (): ReactNode => {
  const [modalOpen, setModalOpen] = useState(false);
  const [editJob, setEditJob] = useState<Job | undefined>(undefined);

  const handleAddJob = () => {
    setEditJob(undefined);
    setModalOpen(true);
  };

  const handleEditJob = (job: Job) => {
    setEditJob(job);
    setModalOpen(true);
  };

  const handleModalChange = (open: boolean) => {
    setModalOpen(open);
    if (!open) setEditJob(undefined);
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <StatusFilter />
        <div className="flex gap-3">
          <CsvExportButton />
          <button
            type="button"
            onClick={handleAddJob}
            className="rounded-lg bg-gray-100 px-4 py-2 text-sm font-medium text-gray-900 hover:bg-gray-200 transition-colors"
          >
            Add Job
          </button>
        </div>
      </div>

      <JobTable onEdit={handleEditJob} />

      <JobFormModal open={modalOpen} onOpenChange={handleModalChange} editJob={editJob} />
    </section>
  );
};
