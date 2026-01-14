"use client";

import React from 'react';
import type { Job } from '../../types';
import { Button } from '../ui';

type Props = {
  job: Job;
  onEdit: (job: Job) => void;
  onDelete: (id: string) => void;
};

function statusClass(status: Job['status']) {
  switch (status) {
    case 'OFFER':
      return 'bg-green-100 text-green-800';
    case 'INTERVIEW':
      return 'bg-blue-100 text-blue-800';
    case 'REJECTED':
      return 'bg-red-100 text-red-800';
    case 'ON_HOLD':
      return 'bg-yellow-100 text-yellow-800';
    case 'APPLIED':
    default:
      return 'bg-gray-100 text-gray-800';
  }
}

export default function JobCard({ job, onEdit, onDelete }: Props) {
  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl p-4 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="text-sm text-gray-500">{job.company}</div>
          <div className="mt-1 text-lg font-medium">{job.role}</div>
          <div className="mt-1 text-sm text-gray-500">{job.location}</div>
        </div>

        <div className="text-right">
          <div className={`inline-block px-2 py-1 rounded-full text-xs font-semibold ${statusClass(job.status)}`}>
            {job.status}
          </div>
          <div className="mt-2 text-sm text-gray-500">{new Date(job.appliedDate).toLocaleDateString()}</div>
          <div className="mt-1 text-xs text-gray-400">{job.source}</div>
        </div>
      </div>

      <div className="mt-4 flex gap-2">
        <Button variant="ghost" onClick={() => onEdit(job)}>Edit</Button>
        <Button variant="danger" onClick={() => onDelete(job.id)}>Delete</Button>
      </div>
    </div>
  );
}
