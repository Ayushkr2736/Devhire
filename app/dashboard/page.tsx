"use client";

import React from 'react';
import { useJobsStore } from '../../store/jobsStore';
import type { Job } from '../../types';
import Link from 'next/link';

export default function DashboardPage() {
    const jobs = useJobsStore((s) => s.jobs);
    const loadJobs = useJobsStore((s) => s.loadJobs);

    React.useEffect(() => {
        loadJobs();
    }, [loadJobs]);

    const total = jobs.length;
    const byStatus = React.useMemo(() => {
        const counts: Record<string, number> = { APPLIED: 0, INTERVIEW: 0, OFFER: 0, REJECTED: 0, ON_HOLD: 0 };
        for (const j of jobs) counts[j.status] = (counts[j.status] || 0) + 1;
        return counts;
    }, [jobs]);

    const recent = [...jobs].sort((a, b) => (b.createdAt > a.createdAt ? 1 : -1)).slice(0, 5);

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-semibold">Dashboard</h1>
            </div>

            <section>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
                    <div className="p-4 rounded-xl bg-white dark:bg-gray-800 shadow-sm border border-gray-100 dark:border-gray-700">
                        <div className="text-sm text-gray-500">Total Applications</div>
                        <div className="mt-2 text-2xl font-semibold">{total}</div>
                    </div>
                    <div className="p-4 rounded-xl bg-white dark:bg-gray-800 shadow-sm border border-gray-100 dark:border-gray-700">
                        <div className="text-sm text-gray-500">Applied</div>
                        <div className="mt-2 text-2xl font-semibold">{byStatus.APPLIED}</div>
                    </div>
                    <div className="p-4 rounded-xl bg-white dark:bg-gray-800 shadow-sm border border-gray-100 dark:border-gray-700">
                        <div className="text-sm text-gray-500">Interviews</div>
                        <div className="mt-2 text-2xl font-semibold">{byStatus.INTERVIEW}</div>
                    </div>
                    <div className="p-4 rounded-xl bg-white dark:bg-gray-800 shadow-sm border border-gray-100 dark:border-gray-700">
                        <div className="text-sm text-gray-500">Offers</div>
                        <div className="mt-2 text-2xl font-semibold">{byStatus.OFFER}</div>
                    </div>
                    <div className="p-4 rounded-xl bg-white dark:bg-gray-800 shadow-sm border border-gray-100 dark:border-gray-700">
                        <div className="text-sm text-gray-500">Rejected</div>
                        <div className="mt-2 text-2xl font-semibold">{byStatus.REJECTED}</div>
                    </div>
                </div>
            </section>

            <section>
                <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 shadow-sm p-4">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-lg font-medium">Recent Applications</h2>
                        <Link href="/applications" className="text-sm text-blue-600 hover:underline">View all</Link>
                    </div>
                    {jobs.length === 0 ? (
                        <div className="py-16 text-center text-gray-500">No applications yet. Add your first application to get started.</div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="text-sm text-gray-500 border-b border-gray-100">
                                        <th className="py-2">Company</th>
                                        <th className="py-2">Role</th>
                                        <th className="py-2">Location</th>
                                        <th className="py-2">Status</th>
                                        <th className="py-2">Applied</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {recent.map((j: Job) => (
                                        <tr key={j.id} className="odd:bg-white even:bg-gray-50 dark:even:bg-gray-900">
                                            <td className="py-3 pr-4">{j.company}</td>
                                            <td className="py-3 pr-4">{j.role}</td>
                                            <td className="py-3 pr-4">{j.location}</td>
                                            <td className="py-3 pr-4">
                                                <span className="inline-block px-2 py-1 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-700">{j.status}</span>
                                            </td>
                                            <td className="py-3 pr-4">{new Date(j.appliedDate).toLocaleDateString()}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
}
