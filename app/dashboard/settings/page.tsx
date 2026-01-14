"use client";

import React from 'react';
import { Button, Modal } from '../../../components/ui';
import { useJobsStore } from '../../../store/jobsStore';
import { useThemeStore } from '../../../store/themeStore';
import { DEVHIRE_THEME_KEY } from '../../../lib/storageKeys';
import { saveJobs, clearJobs } from '../../../lib/jobsStorage';

export default function SettingsPage() {
	const jobs = useJobsStore((s) => s.jobs);
	const loadJobs = useJobsStore((s) => s.loadJobs);
	const clearAll = useJobsStore((s) => s.clearAllJobs);
	const { isDarkMode, toggleTheme } = useThemeStore();

	const [importError, setImportError] = React.useState<string | null>(null);
	const [confirmOpen, setConfirmOpen] = React.useState(false);
	const [confirmAction, setConfirmAction] = React.useState<null | (() => void)>(null);
	const [confirmMessage, setConfirmMessage] = React.useState('');

	function handleExport() {
		const data = JSON.stringify(jobs || [], null, 2);
		const blob = new Blob([data], { type: 'application/json' });
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url;
		a.download = 'devhire-jobs.json';
		document.body.appendChild(a);
		a.click();
		a.remove();
		URL.revokeObjectURL(url);
	}

	async function handleImport(e: React.ChangeEvent<HTMLInputElement>) {
		setImportError(null);
		const file = e.target.files?.[0];
		if (!file) return;
		setImportError(null);
		setConfirmMessage('Importing will overwrite existing jobs. Continue?');
		setConfirmAction(() => async () => {
			try {
				const text = await file.text();
				const parsed = JSON.parse(text);
				if (!Array.isArray(parsed)) throw new Error('Invalid format: expected an array');
				const ok = parsed.every((item: any) => item && typeof item.id === 'string' && typeof item.company === 'string');
				if (!ok) throw new Error('Invalid job objects in file');
				saveJobs(parsed);
				loadJobs();
			} catch (err: any) {
				setImportError(err?.message || 'Import failed');
			} finally {
				setConfirmOpen(false);
			}
		});
		setConfirmOpen(true);
	}

	function handleClear() {
		setConfirmMessage('This will delete ALL jobs permanently. Continue?');
		setConfirmAction(() => () => {
			clearJobs();
			clearAll();
			setConfirmOpen(false);
		});
		setConfirmOpen(true);
	}

	return (
		<div className="space-y-6">
			<div className="flex items-center justify-between">
				<h1 className="text-2xl font-semibold">Settings</h1>
			</div>

			<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
				<div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-100 dark:border-gray-700">
					<h2 className="text-lg font-medium mb-2">Appearance</h2>
					<div className="flex items-center gap-4">
						<div className="text-sm">Dark mode</div>
						<label className="inline-flex items-center gap-2">
							<input type="checkbox" checked={isDarkMode} onChange={toggleTheme} />
							<span className="text-sm">{isDarkMode ? 'Enabled' : 'Disabled'}</span>
						</label>
					</div>
				</div>
				<Modal open={confirmOpen} title="Confirm" onClose={() => setConfirmOpen(false)}>
					<div className="space-y-4">
						<div>{confirmMessage}</div>
						<div className="flex justify-end gap-2">
							<Button variant="secondary" onClick={() => setConfirmOpen(false)}>Cancel</Button>
							<Button onClick={() => { if (confirmAction) confirmAction(); }} variant="danger">Continue</Button>
						</div>
					</div>
				</Modal>

				<div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-100 dark:border-gray-700">
					<h2 className="text-lg font-medium mb-2">Data</h2>
					<div className="flex flex-col gap-3">
						<div className="flex items-center gap-2">
							<Button onClick={handleExport} variant="secondary">Export Jobs (JSON)</Button>
							<label className="inline-block">
								<input type="file" accept="application/json" onChange={handleImport} className="hidden" />
								<Button variant="ghost">Import Jobs</Button>
							</label>
						</div>
						{importError ? <div className="text-sm text-red-600">{importError}</div> : null}

						<div className="pt-2">
							<Button variant="danger" onClick={handleClear}>Clear All Jobs</Button>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

