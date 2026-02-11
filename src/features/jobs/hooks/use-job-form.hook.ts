import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

import type { Job } from '@/types';
import { JOB_STATUSES } from '@/types';

const jobFormSchema = yup.object({
  company: yup.string().required('Company is required').max(100, 'Max 100 characters'),
  role: yup.string().required('Role is required').max(100, 'Max 100 characters'),
  status: yup
    .string()
    .oneOf(JOB_STATUSES, 'Select a valid status')
    .required('Status is required'),
  dateApplied: yup.string().required('Date applied is required'),
  link: yup.string().url('Must be a valid URL').optional().default(''),
  notes: yup.string().optional().default(''),
});

export type JobFormValues = yup.InferType<typeof jobFormSchema>;

interface Props {
  editJob?: Job;
}

interface Return {
  form: ReturnType<typeof useForm<JobFormValues>>;
}

export const useJobForm = ({ editJob }: Props = {}): Return => {
  const form = useForm<JobFormValues>({
    resolver: yupResolver(jobFormSchema),
    defaultValues: {
      company: editJob?.company ?? '',
      role: editJob?.role ?? '',
      status: editJob?.status ?? 'bookmarked',
      dateApplied: editJob?.dateApplied ?? new Date().toISOString().slice(0, 10),
      link: editJob?.link ?? '',
      notes: editJob?.notes ?? '',
    },
  });

  // Reset form when editJob changes (switching between add/edit)
  useEffect(() => {
    form.reset({
      company: editJob?.company ?? '',
      role: editJob?.role ?? '',
      status: editJob?.status ?? 'bookmarked',
      dateApplied: editJob?.dateApplied ?? new Date().toISOString().slice(0, 10),
      link: editJob?.link ?? '',
      notes: editJob?.notes ?? '',
    });
  }, [editJob, form]);

  return { form };
};
