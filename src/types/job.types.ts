export type JobStatus = 'bookmarked' | 'applied' | 'interview' | 'offer' | 'rejected';

export const JOB_STATUSES: JobStatus[] = [
  'bookmarked',
  'applied',
  'interview',
  'offer',
  'rejected',
];

export const JOB_STATUS_LABELS: Record<JobStatus, string> = {
  bookmarked: 'Bookmarked',
  applied: 'Applied',
  interview: 'Interview',
  offer: 'Offer',
  rejected: 'Rejected',
};

export interface Job {
  id: string;
  company: string;
  role: string;
  status: JobStatus;
  dateApplied: string;
  link?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}
