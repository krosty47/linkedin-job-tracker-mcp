import type { ReactNode } from 'react';

import { useJobStore } from '@/stores';
import { exportJobsToCsv } from '@/utils';

export const CsvExportButton = (): ReactNode => {
  const jobs = useJobStore((s) => s.jobs);

  return (
    <button
      type="button"
      onClick={() => exportJobsToCsv(jobs)}
      disabled={jobs.length === 0}
      className="rounded-lg bg-gray-800 px-4 py-2 text-sm font-medium text-gray-300 transition-colors hover:bg-gray-700 disabled:cursor-not-allowed disabled:opacity-40"
    >
      Export CSV
    </button>
  );
};
