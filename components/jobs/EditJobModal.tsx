"use client";

import React from 'react';
import { Modal, Input, Select, Button } from '../ui';
import { useJobsStore } from '../../store/jobsStore';
import type { Job } from '../../types';

const STATUSES = ["APPLIED","INTERVIEW","OFFER","REJECTED","ON_HOLD"];
const SOURCES = ["LINKEDIN","NAUKRI","INDEED","REFERRAL","CAREERS_PAGE","OTHER"];

type Props = {
  open: boolean;
  onClose: () => void;
  job: Job;
};

export default function EditJobModal({ open, onClose, job }: Props) {
  const editJob = useJobsStore((s) => s.editJob);

  const [form, setForm] = React.useState({
    company: '',
    role: '',
    location: '',
    salary: '',
    status: 'APPLIED',
    source: 'LINKEDIN',
    appliedDate: new Date().toISOString().slice(0, 10),
    notes: '',
    jobLink: '',
  });

  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    if (open && job) {
      setForm({
        company: job.company ?? '',
        role: job.role ?? '',
        location: job.location ?? '',
        salary: job.salary ?? '',
        status: job.status ?? 'APPLIED',
        source: job.source ?? 'LINKEDIN',
        appliedDate: job.appliedDate ? job.appliedDate.slice(0,10) : new Date().toISOString().slice(0,10),
        notes: job.notes ?? '',
        jobLink: job.jobLink ?? '',
      });
      setError(null);
    }
  }, [open, job]);

  function validate() {
    if (!form.company.trim()) return 'Company is required';
    if (!form.role.trim()) return 'Role is required';
    return null;
  }

  function handleSubmit(e?: React.FormEvent) {
    e?.preventDefault();
    const v = validate();
    if (v) {
      setError(v);
      return;
    }

    const updates: Partial<Job> = {
      company: form.company.trim(),
      role: form.role.trim(),
      location: form.location.trim(),
      salary: form.salary ? form.salary.trim() : undefined,
      status: form.status as Job['status'],
      source: form.source as Job['source'],
      appliedDate: new Date(form.appliedDate).toISOString(),
      notes: form.notes ? form.notes.trim() : undefined,
      jobLink: form.jobLink ? form.jobLink.trim() : undefined,
    };

    editJob(job.id, updates);
    onClose();
  }

  return (
    <Modal open={open} title="Edit Job" onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-3">
        {error ? <div className="text-sm text-red-600">{error}</div> : null}

        <Input label="Company" name="company" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} required />
        <Input label="Role" name="role" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} required />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <Input label="Location" name="location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
          <Input label="Salary" name="salary" value={form.salary} onChange={(e) => setForm({ ...form, salary: e.target.value })} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <Select label="Status" value={form.status} onChange={(v) => setForm({ ...form, status: v })} options={STATUSES.map((s) => ({ label: s, value: s }))} />
          <Select label="Source" value={form.source} onChange={(v) => setForm({ ...form, source: v })} options={SOURCES.map((s) => ({ label: s, value: s }))} />
          <Input label="Applied Date" name="appliedDate" type="date" value={form.appliedDate} onChange={(e) => setForm({ ...form, appliedDate: e.target.value })} />
        </div>

        <div>
          <label className="text-sm font-medium text-gray-700">Notes</label>
          <textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className="w-full rounded-xl border border-gray-200 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition mt-2" rows={4} />
        </div>

        <Input label="Job Link" name="jobLink" value={form.jobLink} onChange={(e) => setForm({ ...form, jobLink: e.target.value })} />

        <div className="flex items-center justify-end gap-2">
          <Button variant="secondary" onClick={onClose}>Cancel</Button>
          <Button type="submit">Save</Button>
        </div>
      </form>
    </Modal>
  );
}
