import type { ReactNode } from 'react';

import type { JobStatus } from '@/types';
import { JOB_STATUSES, JOB_STATUS_LABELS } from '@/types';
import { useJobStore } from '@/stores';

export const StatusFilter = (): ReactNode => {
  const statusFilter = useJobStore((s) => s.statusFilter);
  const setStatusFilter = useJobStore((s) => s.setStatusFilter);

  const filters: Array<{ value: JobStatus | 'all'; label: string }> = [
    { value: 'all', label: 'All' },
    ...JOB_STATUSES.map((status) => ({ value: status, label: JOB_STATUS_LABELS[status] })),
  ];

  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by status">
      {filters.map(({ value, label }) => (
        <button
          key={value}
          type="button"
          onClick={() => setStatusFilter(value)}
          className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
            statusFilter === value
              ? 'bg-gray-100 text-gray-900'
              : 'bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-gray-200'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
};
