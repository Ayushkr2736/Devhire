import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <header className="flex items-center justify-between px-8 py-6">
        <div className="text-2xl font-bold text-white">
          Dev<span className="text-purple-400">Hire</span>
        </div>
        <Link
          href="/dashboard"
          className="rounded-full bg-purple-600 px-6 py-2 text-sm font-medium text-white transition hover:bg-purple-500"
        >
          Go to Dashboard
        </Link>
      </header>

      {/* Hero Section */}
      <main className="flex flex-col items-center justify-center px-8 py-24 text-center">
        <h1 className="max-w-4xl text-5xl font-bold leading-tight text-white md:text-6xl">
          Track Your Job Applications
          <span className="block text-purple-400">Like a Pro</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-gray-300">
          DevHire helps developers organize their job search. Track applications,
          manage resumes, and never lose sight of your dream job again.
        </p>

        <div className="mt-10 flex gap-4">
          <Link
            href="/dashboard"
            className="rounded-full bg-purple-600 px-8 py-4 text-lg font-semibold text-white transition hover:bg-purple-500 hover:scale-105"
          >
            Get Started →
          </Link>
          <Link
            href="/applications"
            className="rounded-full border border-purple-400 px-8 py-4 text-lg font-semibold text-purple-400 transition hover:bg-purple-400/10"
          >
            View Applications
          </Link>
        </div>

        {/* Features Grid */}
        <div className="mt-24 grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-3">
          <div className="rounded-2xl bg-white/5 p-8 backdrop-blur-sm border border-white/10">
            <div className="mb-4 text-4xl">📊</div>
            <h3 className="text-xl font-semibold text-white">Dashboard Analytics</h3>
            <p className="mt-2 text-gray-400">
              See your application stats at a glance - applied, interviews, offers, and more.
            </p>
          </div>

          <div className="rounded-2xl bg-white/5 p-8 backdrop-blur-sm border border-white/10">
            <div className="mb-4 text-4xl">📝</div>
            <h3 className="text-xl font-semibold text-white">Application Tracker</h3>
            <p className="mt-2 text-gray-400">
              Track every job application with company, role, status, and important dates.
            </p>
          </div>

          <div className="rounded-2xl bg-white/5 p-8 backdrop-blur-sm border border-white/10">
            <div className="mb-4 text-4xl">📄</div>
            <h3 className="text-xl font-semibold text-white">Resume Manager</h3>
            <p className="mt-2 text-gray-400">
              Upload resumes and automatically extract skills, projects, and experience.
            </p>
          </div>
        </div>

        {/* Status Legend */}
        <div className="mt-16 flex flex-wrap justify-center gap-4">
          <span className="rounded-full bg-blue-500/20 px-4 py-2 text-sm text-blue-400">Applied</span>
          <span className="rounded-full bg-yellow-500/20 px-4 py-2 text-sm text-yellow-400">Interview</span>
          <span className="rounded-full bg-green-500/20 px-4 py-2 text-sm text-green-400">Offer</span>
          <span className="rounded-full bg-red-500/20 px-4 py-2 text-sm text-red-400">Rejected</span>
          <span className="rounded-full bg-gray-500/20 px-4 py-2 text-sm text-gray-400">On Hold</span>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-8 text-center text-gray-500">
        <p>Built for developers, by developers 💜</p>
      </footer>
    </div>
  );
}
