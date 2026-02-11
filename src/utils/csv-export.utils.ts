import type { Job } from '@/types';
import { JOB_STATUS_LABELS } from '@/types';

const escapeCsvField = (value: string): string => {
  if (value.includes(',') || value.includes('"') || value.includes('\n')) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
};

export const exportJobsToCsv = (jobs: Job[]): void => {
  if (jobs.length === 0) return;

  const headers = ['Company', 'Role', 'Status', 'Date Applied', 'Link', 'Notes'];
  const rows = jobs.map((job) => [
    escapeCsvField(job.company),
    escapeCsvField(job.role),
    escapeCsvField(JOB_STATUS_LABELS[job.status]),
    escapeCsvField(job.dateApplied),
    escapeCsvField(job.link ?? ''),
    escapeCsvField(job.notes ?? ''),
  ]);

  const csv = [headers.join(','), ...rows.map((row) => row.join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `job-tracker-export-${new Date().toISOString().slice(0, 10)}.csv`;
  anchor.click();

  URL.revokeObjectURL(url);
};
