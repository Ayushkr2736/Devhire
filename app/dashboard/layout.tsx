import React from 'react';
import Link from 'next/link';
import Topbar from '../../components/dashboard/Topbar';

export const metadata = {
    title: 'DevHire Dashboard',
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const nav = [
        { label: 'Dashboard', href: '/dashboard' },
        { label: 'Applications', href: '/dashboard/applications' },
        { label: 'Resume Analyzer', href: '/dashboard/resume' },
        { label: 'Analytics', href: '/dashboard/analytics' },
        { label: 'Settings', href: '/dashboard/settings' },
    ];

    return (
        <div className="min-h-screen flex bg-zinc-50 dark:bg-gray-900 text-gray-900 dark:text-gray-50">
            <aside className="hidden md:flex md:w-64 md:flex-col md:gap-6 md:py-8 md:px-6 bg-white dark:bg-gray-800 border-r border-gray-100 dark:border-gray-700">
                <div className="text-2xl font-bold">DevHire</div>
                <nav className="flex flex-col gap-2 mt-6">
                    {nav.map((n) => (
                        <Link key={n.href} href={n.href} className="rounded-md px-3 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700">
                            {n.label}
                        </Link>
                    ))}
                </nav>
            </aside>
            <div className="flex-1 flex flex-col">
                <header className="w-full border-b border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 px-4 py-4">
                    <div className="max-w-6xl mx-auto flex items-center justify-between">
                        <Topbar />
                    </div>
                </header>
                <main className="flex-1 w-full max-w-6xl mx-auto p-6">{children}</main>
            </div>
        </div>
    );
}
