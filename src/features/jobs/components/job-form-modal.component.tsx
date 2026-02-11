import type { ReactNode } from 'react';
import { Controller } from 'react-hook-form';
import {
  Dialog,
  DialogPortal,
  DialogOverlay,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from '@radix-ui/react-dialog';
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectPortal,
  SelectContent,
  SelectViewport,
  SelectItem,
  SelectItemText,
} from '@radix-ui/react-select';
import { Label } from '@radix-ui/react-label';

import type { Job, JobStatus } from '@/types';
import { JOB_STATUSES, JOB_STATUS_LABELS } from '@/types';
import { useJobStore } from '@/stores';
import { useJobForm } from '../hooks';

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  editJob?: Job;
}

export const JobFormModal = ({ open, onOpenChange, editJob }: Props): ReactNode => {
  const addJob = useJobStore((s) => s.addJob);
  const updateJob = useJobStore((s) => s.updateJob);
  const { form } = useJobForm({ editJob });
  const { register, handleSubmit, control, formState: { errors } } = form;

  const onSubmit = handleSubmit((data) => {
    if (editJob) {
      updateJob(editJob.id, {
        company: data.company,
        role: data.role,
        status: data.status as JobStatus,
        dateApplied: data.dateApplied,
        link: data.link || undefined,
        notes: data.notes || undefined,
      });
    } else {
      addJob({
        company: data.company,
        role: data.role,
        status: data.status as JobStatus,
        dateApplied: data.dateApplied,
        link: data.link || undefined,
        notes: data.notes || undefined,
      });
    }
    onOpenChange(false);
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogPortal>
        <DialogOverlay className="fixed inset-0 bg-black/60" />
        <DialogContent className="fixed left-1/2 top-1/2 w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-xl border border-gray-800 bg-gray-900 p-6 shadow-xl">
          <DialogTitle className="text-lg font-semibold text-gray-100">
            {editJob ? 'Edit Job' : 'Add Job'}
          </DialogTitle>
          <DialogDescription className="mt-1 text-sm text-gray-400">
            {editJob ? 'Update the job application details.' : 'Add a new job application to track.'}
          </DialogDescription>

          <form onSubmit={onSubmit} className="mt-4 space-y-4">
            <FormField label="Company" error={errors.company?.message}>
              <input
                {...register('company')}
                className="w-full rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-gray-100 placeholder-gray-500 focus:border-gray-500 focus:outline-none"
                placeholder="e.g. Google"
              />
            </FormField>

            <FormField label="Role" error={errors.role?.message}>
              <input
                {...register('role')}
                className="w-full rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-gray-100 placeholder-gray-500 focus:border-gray-500 focus:outline-none"
                placeholder="e.g. Software Engineer"
              />
            </FormField>

            <FormField label="Status" error={errors.status?.message}>
              <Controller
                name="status"
                control={control}
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="flex w-full items-center justify-between rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-gray-100 focus:border-gray-500 focus:outline-none">
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectPortal>
                      <SelectContent className="overflow-hidden rounded-lg border border-gray-700 bg-gray-800 shadow-xl">
                        <SelectViewport className="p-1">
                          {JOB_STATUSES.map((status) => (
                            <SelectItem
                              key={status}
                              value={status}
                              className="cursor-pointer rounded-md px-3 py-2 text-sm text-gray-100 outline-none data-[highlighted]:bg-gray-700"
                            >
                              <SelectItemText>{JOB_STATUS_LABELS[status]}</SelectItemText>
                            </SelectItem>
                          ))}
                        </SelectViewport>
                      </SelectContent>
                    </SelectPortal>
                  </Select>
                )}
              />
            </FormField>

            <FormField label="Date Applied" error={errors.dateApplied?.message}>
              <input
                type="date"
                {...register('dateApplied')}
                className="w-full rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-gray-100 focus:border-gray-500 focus:outline-none"
              />
            </FormField>

            <FormField label="Link" error={errors.link?.message}>
              <input
                {...register('link')}
                className="w-full rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-gray-100 placeholder-gray-500 focus:border-gray-500 focus:outline-none"
                placeholder="https://..."
              />
            </FormField>

            <FormField label="Notes" error={errors.notes?.message}>
              <textarea
                {...register('notes')}
                rows={3}
                className="w-full rounded-lg border border-gray-700 bg-gray-800 px-3 py-2 text-sm text-gray-100 placeholder-gray-500 focus:border-gray-500 focus:outline-none resize-none"
                placeholder="Any notes..."
              />
            </FormField>

            <div className="flex justify-end gap-3 pt-2">
              <DialogClose asChild>
                <button
                  type="button"
                  className="rounded-lg px-4 py-2 text-sm text-gray-400 hover:text-gray-200 transition-colors"
                >
                  Cancel
                </button>
              </DialogClose>
              <button
                type="submit"
                className="rounded-lg bg-gray-100 px-4 py-2 text-sm font-medium text-gray-900 hover:bg-gray-200 transition-colors"
              >
                {editJob ? 'Save Changes' : 'Add Job'}
              </button>
            </div>
          </form>
        </DialogContent>
      </DialogPortal>
    </Dialog>
  );
};

// Co-located helper — only used in this file
interface FormFieldProps {
  label: string;
  error?: string;
  children: ReactNode;
}

const FormField = ({ label, error, children }: FormFieldProps): ReactNode => (
  <div className="space-y-1">
    <Label className="text-sm font-medium text-gray-300">{label}</Label>
    {children}
    {error && <p className="text-xs text-red-400">{error}</p>}
  </div>
);
