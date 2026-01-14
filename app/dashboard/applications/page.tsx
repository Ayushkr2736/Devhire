"use client";

import React from 'react';
import { Button, Input, Select, Modal } from '../../../components/ui';
import { useJobsStore } from '../../../store/jobsStore';
import type { Job } from '../../../types';

const STATUSES = ["APPLIED", "INTERVIEW", "OFFER", "REJECTED", "ON_HOLD"] as const;
const SOURCES = ["LINKEDIN", "NAUKRI", "INDEED", "REFERRAL", "CAREERS_PAGE", "OTHER"] as const;

function formatDate(iso?: string) {
  if (!iso) return '-';
  try { return new Date(iso).toLocaleDateString(); } catch { return iso; }
}

export default function ApplicationsPage() {
  const jobs = useJobsStore((s) => s.jobs);
  const loadJobs = useJobsStore((s) => s.loadJobs);
  const addNewJob = useJobsStore((s) => s.addNewJob);
  const editJob = useJobsStore((s) => s.editJob);
  const removeJob = useJobsStore((s) => s.removeJob);

  React.useEffect(() => { loadJobs(); }, [loadJobs]);

  const [statusFilter, setStatusFilter] = React.useState<string>('');
  const [sourceFilter, setSourceFilter] = React.useState<string>('');
  const [query, setQuery] = React.useState('');

  const [modalOpen, setModalOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<Job | null>(null);
  const [confirmOpen, setConfirmOpen] = React.useState(false);
  const [targetDeleteId, setTargetDeleteId] = React.useState<string | null>(null);
  const loading = useJobsStore((s) => s.loading);

  const filtered = React.useMemo(() => {
    return jobs.filter((j) => {
      if (statusFilter && j.status !== statusFilter) return false;
      if (sourceFilter && j.source !== sourceFilter) return false;
      if (query) {
        const q = query.toLowerCase();
        if (!j.company.toLowerCase().includes(q) && !j.role.toLowerCase().includes(q)) return false;
      }
      return true;
    });
  }, [jobs, statusFilter, sourceFilter, query]);

  // form state for add/edit
  const emptyForm = {
    company: '', role: '', location: '', salary: '', status: 'APPLIED', source: 'OTHER', appliedDate: new Date().toISOString().slice(0, 10), notes: '', jobLink: ''
  };

  const [form, setForm] = React.useState<any>(emptyForm);

  function openAdd() {
    setEditing(null);
    setForm(emptyForm);
    setModalOpen(true);
  }

  function openEdit(job: Job) {
    setEditing(job);
    setForm({
      company: job.company,
      role: job.role,
      location: job.location,
      salary: job.salary || '',
      status: job.status,
      source: job.source,
      appliedDate: job.appliedDate ? job.appliedDate.slice(0, 10) : new Date().toISOString().slice(0, 10),
      notes: job.notes || '',
      jobLink: job.jobLink || '',
    });
    setModalOpen(true);
  }

  function submitForm(e?: React.FormEvent) {
    e?.preventDefault();
    const payload = {
      company: form.company,
      role: form.role,
      location: form.location,
      salary: form.salary || undefined,
      status: form.status,
      source: form.source,
      appliedDate: form.appliedDate,
      notes: form.notes || undefined,
      jobLink: form.jobLink || undefined,
    };

    if (editing) {
      editJob(editing.id, payload);
    } else {
      addNewJob(payload);
    }

    setModalOpen(false);
  }

  const renderContent = () => {
    if (loading) {
      return (
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-12 rounded-lg bg-gray-100 dark:bg-gray-900 animate-pulse" />
          ))}
        </div>
      );
    }

    if (filtered.length === 0) {
      return <div className="text-center py-12 text-gray-500">No matching applications.</div>;
    }

    return (
      <div>
        {/* table for md+ */}
        <div className="hidden md:block bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="text-sm text-gray-500 border-b border-gray-100">
                <tr>
                  <th className="px-4 py-3">Company</th>
                  <th className="px-4 py-3">Role</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Applied</th>
                  <th className="px-4 py-3">Source</th>
                  <th className="px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((j) => (
                  <tr key={j.id} className="odd:bg-white even:bg-gray-50 dark:even:bg-gray-900">
                    <td className="px-4 py-3 align-top">{j.company}</td>
                    <td className="px-4 py-3 align-top">{j.role}</td>
                    <td className="px-4 py-3 align-top">
                      <span className="inline-block px-2 py-1 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-700">{j.status}</span>
                    </td>
                    <td className="px-4 py-3 align-top">{formatDate(j.appliedDate)}</td>
                    <td className="px-4 py-3 align-top">{j.source}</td>
                    <td className="px-4 py-3 align-top flex gap-2">
                      <Button variant="ghost" onClick={() => openEdit(j)} aria-label={`Edit ${j.company} ${j.role}`}>Edit</Button>
                      <Button variant="danger" onClick={() => { setTargetDeleteId(j.id); setConfirmOpen(true); }} aria-label={`Delete ${j.company} ${j.role}`}>Delete</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* mobile cards */}
        <div className="space-y-3 md:hidden">
          {filtered.map((j) => (
            <div key={j.id} className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-100 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-gray-500">{j.company}</div>
                  <div className="text-base font-medium">{j.role}</div>
                  <div className="text-sm text-gray-500">{j.location}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm">{formatDate(j.appliedDate)}</div>
                  <div className="text-xs mt-1 inline-block px-2 py-1 rounded-full bg-gray-100 dark:bg-gray-700">{j.status}</div>
                </div>
              </div>

              <div className="mt-3 flex gap-2">
                <Button variant="ghost" onClick={() => openEdit(j)} aria-label={`Edit ${j.company} ${j.role}`}>Edit</Button>
                <Button variant="danger" onClick={() => { setTargetDeleteId(j.id); setConfirmOpen(true); }} aria-label={`Delete ${j.company} ${j.role}`}>Delete</Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Applications</h1>
        <div className="flex items-center gap-2">
          <Button variant="secondary" onClick={openAdd}>Add Job</Button>
        </div>
      </div>

      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <Select label="Status" value={statusFilter} onChange={setStatusFilter} options={[{ label: 'All', value: '' }, ...STATUSES.map(s => ({ label: s, value: s }))]} />
          <Select label="Source" value={sourceFilter} onChange={setSourceFilter} options={[{ label: 'All', value: '' }, ...SOURCES.map(s => ({ label: s, value: s }))]} />
        </div>
        <div className="w-full md:w-1/3">
          <Input placeholder="Search company or role" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
      </div>

      {renderContent()}

      <Modal open={confirmOpen} title="Delete Application" onClose={() => setConfirmOpen(false)}>
        <div className="space-y-4">
          <div>Are you sure you want to delete this application? This cannot be undone.</div>
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setConfirmOpen(false)}>Cancel</Button>
            <Button variant="danger" onClick={() => { if (targetDeleteId) { removeJob(targetDeleteId); setTargetDeleteId(null); } setConfirmOpen(false); }}>Delete</Button>
          </div>
        </div>
      </Modal>

      <Modal open={modalOpen} title={editing ? 'Edit Job' : 'Add Job'} onClose={() => setModalOpen(false)}>
        <form onSubmit={submitForm} className="space-y-3">
          <Input label="Company" name="company" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} required />
          <Input label="Role" name="role" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} required />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Input label="Location" name="location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
            <Input label="Salary" name="salary" value={form.salary} onChange={(e) => setForm({ ...form, salary: e.target.value })} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <Select label="Status" name="status" value={form.status} onChange={(v) => setForm({ ...form, status: v })} options={STATUSES.map(s => ({ label: s, value: s }))} />
            <Select label="Source" name="source" value={form.source} onChange={(v) => setForm({ ...form, source: v })} options={SOURCES.map(s => ({ label: s, value: s }))} />
            <Input label="Applied Date" name="appliedDate" type="date" value={form.appliedDate} onChange={(e) => setForm({ ...form, appliedDate: e.target.value })} />
          </div>

          <Input label="Job Link" name="jobLink" value={form.jobLink} onChange={(e) => setForm({ ...form, jobLink: e.target.value })} />
          <Input label="Notes" name="notes" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />

          <div className="flex items-center justify-end gap-2">
            <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button type="submit">{editing ? 'Save' : 'Add'}</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
