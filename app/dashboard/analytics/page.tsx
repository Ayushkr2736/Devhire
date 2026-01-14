"use client";

import React from 'react';
import { useJobsStore } from '../../../store/jobsStore';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip as ReTooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts';

const STATUS_COLORS: Record<string, string> = {
  APPLIED: '#60A5FA',
  INTERVIEW: '#34D399',
  OFFER: '#10B981',
  REJECTED: '#F87171',
  ON_HOLD: '#FBBF24',
};

const SOURCE_COLORS = ['#60A5FA', '#34D399', '#FBBF24', '#F87171', '#A78BFA', '#F472B6'];

export default function AnalyticsPage() {
  const jobs = useJobsStore((s) => s.jobs);
  const loading = useJobsStore((s) => s.loading);

  const statusCounts = React.useMemo(() => {
    const map: Record<string, number> = { APPLIED: 0, INTERVIEW: 0, OFFER: 0, REJECTED: 0, ON_HOLD: 0 };
    for (const j of jobs) map[j.status] = (map[j.status] || 0) + 1;
    return Object.entries(map).map(([key, value]) => ({ name: key, value }));
  }, [jobs]);

  const sourceCounts = React.useMemo(() => {
    const map: Record<string, number> = {};
    for (const j of jobs) map[j.source] = (map[j.source] || 0) + 1;
    return Object.entries(map).map(([name, value]) => ({ name, value }));
  }, [jobs]);

  if (loading) return <div className="p-6">Loading analytics…</div>;

  if (!jobs || jobs.length === 0)
    return <div className="p-6 text-center text-gray-500">No application data yet. Add jobs to see analytics.</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Analytics</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-100 dark:border-gray-700">
          <h2 className="text-lg font-medium mb-2">Applications by Status</h2>
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie data={statusCounts} dataKey="value" nameKey="name" innerRadius={60} outerRadius={100} paddingAngle={4}>
                  {statusCounts.map((entry, idx) => (
                    <Cell key={`cell-${idx}`} fill={STATUS_COLORS[entry.name] || '#CBD5E1'} />
                  ))}
                </Pie>
                <ReTooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-100 dark:border-gray-700">
          <h2 className="text-lg font-medium mb-2">Applications by Source</h2>
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
              <BarChart data={sourceCounts} margin={{ top: 10, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis allowDecimals={false} />
                <ReTooltip />
                <Bar dataKey="value">
                  {sourceCounts.map((entry, idx) => (
                    <Cell key={`cell-src-${idx}`} fill={SOURCE_COLORS[idx % SOURCE_COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
