import type { ReactNode } from 'react';

import type { JobStatus } from '@/types';
import { JOB_STATUS_LABELS } from '@/types';

const STATUS_STYLES: Record<JobStatus, string> = {
  bookmarked: 'bg-blue-500/20 text-blue-400',
  applied: 'bg-yellow-500/20 text-yellow-400',
  interview: 'bg-purple-500/20 text-purple-400',
  offer: 'bg-green-500/20 text-green-400',
  rejected: 'bg-red-500/20 text-red-400',
};

interface Props {
  status: JobStatus;
}

export const StatusBadge = ({ status }: Props): ReactNode => {
  return (
    <span
      className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${STATUS_STYLES[status]}`}
    >
      {JOB_STATUS_LABELS[status]}
    </span>
  );
};
