"use client";

import React from 'react';
import { Input, Button } from '../../../components/ui';
import { useResumeStore } from '../../../store/resumeStore';
import analyzeText from '../../../lib/resumeAnalyzer';

export default function ResumePage() {
  const resumes = useResumeStore((s) => s.resumes);
  const selectedId = useResumeStore((s) => s.selectedResumeId);
  const loadResumes = useResumeStore((s) => s.loadResumes);
  const addNewResume = useResumeStore((s) => s.addNewResume);
  const selectResume = useResumeStore((s) => s.selectResume);

  React.useEffect(() => { loadResumes(); }, [loadResumes]);

  const [rawText, setRawText] = React.useState('');
  const [name, setName] = React.useState('');
  const [jobDesc, setJobDesc] = React.useState('');

  function handleSave() {
    if (!name.trim() || !rawText.trim()) return;
    addNewResume(rawText, name.trim());
    setRawText('');
    setName('');
  }

  const selected = resumes.find((r) => r.id === selectedId) || null;
  const analysis = selected ? analyzeText(selected.rawText, jobDesc) : null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="md:col-span-2 space-y-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-100 dark:border-gray-700">
          <h2 className="text-lg font-medium mb-2">Paste Resume Text</h2>
          <textarea value={rawText} onChange={(e)=>setRawText(e.target.value)} rows={8} className="w-full rounded-xl border border-gray-200 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />

          <h3 className="text-sm font-medium mt-4 mb-2">Job Description (optional)</h3>
          <textarea value={jobDesc} onChange={(e)=>setJobDesc(e.target.value)} rows={6} placeholder="Paste the job description to tailor analysis" className="w-full rounded-xl border border-gray-200 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />

          <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-3">
            <Input placeholder="Resume name" value={name} onChange={(e)=>setName(e.target.value)} />
            <div className="md:col-span-2 flex items-center gap-2">
              <Button onClick={handleSave} variant="primary">Save Resume</Button>
              <Button variant="ghost" onClick={() => { setRawText(''); setName(''); }}>Clear</Button>
            </div>
          </div>
        </div>

        {selected && analysis && (
          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-100 dark:border-gray-700">
            <h3 className="text-lg font-medium">Analysis for {selected.name}</h3>
            <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-lg bg-gray-50 dark:bg-gray-900">
                <div className="text-sm text-gray-500">ATS Score</div>
                <div className="text-2xl font-semibold">{analysis.atsScore}</div>
              </div>

              <div className="p-4 rounded-lg bg-gray-50 dark:bg-gray-900 md:col-span-2">
                <div className="text-sm text-gray-500">Matched Keywords</div>
                <div className="mt-2 flex flex-wrap gap-2">{analysis.matchedKeywords.map(k => <span key={k} className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-800">{k}</span>)}</div>

                <div className="mt-3 text-sm text-gray-500">Missing Keywords</div>
                <div className="mt-2 flex flex-wrap gap-2">{analysis.missingKeywords.slice(0,10).map(k => <span key={k} className="text-xs px-2 py-1 rounded-full bg-red-100 text-red-800">{k}</span>)}</div>
              </div>
            </div>

            <div className="mt-4">
              <div className="text-sm text-gray-500">Suggestions</div>
              <ul className="list-disc ml-5 mt-2 text-sm">
                {analysis.suggestions.map((s, i) => <li key={i}>{s}</li>)}
              </ul>
            </div>
          </div>
        )}
      </div>

      <aside className="space-y-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-100 dark:border-gray-700">
          <h3 className="text-lg font-medium">Saved Resumes</h3>
          {resumes.length === 0 ? (
            <div className="py-6 text-center text-gray-500">No resumes saved.</div>
          ) : (
            <div className="mt-3 space-y-2">
              {resumes.map((r) => (
                <button key={r.id} onClick={() => selectResume(r.id)} className={`w-full text-left p-2 rounded-md ${selectedId===r.id ? 'bg-blue-50 dark:bg-blue-900' : 'hover:bg-gray-50 dark:hover:bg-gray-900'}`}>
                  <div className="text-sm font-medium">{r.name}</div>
                  <div className="text-xs text-gray-500">{new Date(r.createdAt).toLocaleString()}</div>
                </button>
              ))}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
