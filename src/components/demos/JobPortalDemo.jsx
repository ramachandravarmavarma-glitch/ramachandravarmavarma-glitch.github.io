import { useState } from 'react';
import { Briefcase, CheckCircle2 } from 'lucide-react';

const SEEDED_JOBS = [
  { id: 1, title: 'Python Backend Intern', company: 'Demo Labs', mode: 'Remote', stack: 'Flask · SQL' },
  { id: 2, title: 'Junior ML Engineer', company: 'Sample AI', mode: 'Hybrid', stack: 'Scikit-learn · Pandas' },
  { id: 3, title: 'Frontend React Intern', company: 'Studio North', mode: 'Remote', stack: 'React · Tailwind' },
];

/**
 * Interactive role-switching job board preview for Cognevance Online Job Portal.
 */
export function JobPortalDemo() {
  const [role, setRole] = useState('jobseeker');
  const [jobs, setJobs] = useState(SEEDED_JOBS);
  const [applied, setApplied] = useState([]);
  const [newTitle, setNewTitle] = useState('');
  const [newStack, setNewStack] = useState('Python · Flask');

  const postJob = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    setJobs((prev) => [{ id: Date.now(), title: newTitle.trim(), company: 'Employer Preview', mode: 'Remote', stack: newStack }, ...prev]);
    setNewTitle('');
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-xl border border-line bg-surface p-1 gap-1">
          {['jobseeker', 'employer'].map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRole(r)}
              className={`rounded-lg px-3 py-1 font-mono text-[11px] capitalize transition-colors ${
                role === r ? 'bg-emerald-600 text-white' : 'text-muted hover:text-ink'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
        <span className="font-mono text-[10.5px] text-subtle">
          Sample UI preview · JWT + SQL in repo
        </span>
      </div>

      {role === 'employer' ? (
        <form onSubmit={postJob} className="flex flex-wrap gap-2 rounded-xl border border-dashed border-amber-400/40 bg-surface p-2.5">
          <input
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="New role title..."
            className="flex-1 min-w-[140px] rounded-lg border border-line bg-surface-elevated px-2.5 py-1.5 text-xs text-ink"
          />
          <input
            type="text"
            value={newStack}
            onChange={(e) => setNewStack(e.target.value)}
            className="w-36 rounded-lg border border-line bg-surface-elevated px-2.5 py-1.5 text-xs text-ink"
          />
          <button type="submit" className="btn-primary rounded-lg px-3 py-1.5 text-xs font-semibold">
            Post Job
          </button>
        </form>
      ) : null}

      <div className="space-y-2 max-h-48 overflow-y-auto">
        {jobs.map((job) => {
          const isApplied = applied.includes(job.id);
          return (
            <div key={job.id} className="flex items-center justify-between gap-3 rounded-xl border border-line bg-surface-elevated p-3">
              <div className="min-w-0">
                <p className="text-xs font-bold text-ink flex items-center gap-1.5">
                  <Briefcase className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                  <span className="truncate">{job.title}</span>
                </p>
                <p className="font-mono text-[10.5px] text-subtle mt-0.5">
                  {job.company} · {job.mode} · {job.stack}
                </p>
              </div>
              {role === 'jobseeker' ? (
                <button
                  type="button"
                  disabled={isApplied}
                  onClick={() => setApplied((prev) => [...prev, job.id])}
                  className={`shrink-0 rounded-lg px-3 py-1.5 text-[11px] font-semibold transition-colors ${
                    isApplied
                      ? 'border border-emerald-400/40 bg-emerald-500/15 text-emerald-300 inline-flex items-center gap-1'
                      : 'btn-ghost hover:border-emerald-400/50'
                  }`}
                >
                  {isApplied ? <><CheckCircle2 className="h-3 w-3" /> Applied</> : 'Apply'}
                </button>
              ) : (
                <span className="font-mono text-[10px] text-amber-400 shrink-0">Active</span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
