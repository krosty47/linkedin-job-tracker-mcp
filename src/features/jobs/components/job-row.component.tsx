import type { ReactNode } from 'react';

import type { Job } from '@/types';
import { StatusBadge } from './status-badge.component';

interface Props {
  job: Job;
  onEdit: (job: Job) => void;
  onDelete: (id: string) => void;
}

export const JobRow = ({ job, onEdit, onDelete }: Props): ReactNode => {
  const handleDelete = () => {
    if (window.confirm(`Delete "${job.role}" at ${job.company}?`)) {
      onDelete(job.id);
    }
  };

  return (
    <tr className="border-b border-gray-800 hover:bg-gray-800/50 transition-colors">
      <td className="px-4 py-3 font-medium">{job.company}</td>
      <td className="px-4 py-3">{job.role}</td>
      <td className="px-4 py-3">
        <StatusBadge status={job.status} />
      </td>
      <td className="px-4 py-3 text-gray-400">{job.dateApplied}</td>
      <td className="px-4 py-3">
        {job.link ? (
          <a
            href={job.link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 hover:text-blue-300 underline"
          >
            Link
          </a>
        ) : (
          <span className="text-gray-600">—</span>
        )}
      </td>
      <td className="px-4 py-3 max-w-xs truncate text-gray-400">{job.notes || '—'}</td>
      <td className="px-4 py-3">
        <div className="flex gap-2">
          <button
            type="button"
            aria-label={`Edit ${job.role} at ${job.company}`}
            onClick={() => onEdit(job)}
            className="rounded px-2 py-1 text-xs text-gray-400 hover:bg-gray-700 hover:text-gray-200 transition-colors"
          >
            Edit
          </button>
          <button
            type="button"
            aria-label={`Delete ${job.role} at ${job.company}`}
            onClick={handleDelete}
            className="rounded px-2 py-1 text-xs text-red-400 hover:bg-red-900/30 hover:text-red-300 transition-colors"
          >
            Delete
          </button>
        </div>
      </td>
    </tr>
  );
};
