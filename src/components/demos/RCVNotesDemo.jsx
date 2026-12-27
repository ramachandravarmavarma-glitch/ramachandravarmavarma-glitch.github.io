import { useMemo, useState } from 'react';
import { Plus } from 'lucide-react';

const SEEDED = [
  { id: 1, title: 'Learning Flask Blueprints', tag: 'Backend', body: 'Splitting auth, analytics, and API routes keeps growing student projects clean and readable.' },
  { id: 2, title: 'Why Split Before Scaling', tag: 'ML Notes', body: 'Always fit StandardScaler on training rows only, then transform test samples to avoid data leakage.' },
];

/**
 * Interactive mini-blog & live word counter preview for RCV Notes.
 */
export function RCVNotesDemo() {
  const [notes, setNotes] = useState(SEEDED);
  const [title, setTitle] = useState('');
  const [tag, setTag] = useState('Notes');
  const [body, setBody] = useState('');
  const [filter, setFilter] = useState('All');

  const wordCount = useMemo(() => (body.trim() ? body.trim().split(/\s+/).length : 0), [body]);
  const visible = notes.filter((n) => filter === 'All' || n.tag === filter);
  const tags = ['All', ...new Set(notes.map((n) => n.tag))];

  const addNote = (e) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;
    setNotes((prev) => [{ id: Date.now(), title: title.trim(), tag, body: body.trim() }, ...prev]);
    setTitle('');
    setBody('');
  };

  return (
    <div className="space-y-3">
      <form onSubmit={addNote} className="rounded-2xl border border-line bg-surface p-3 space-y-2.5">
        <div className="flex gap-2">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Note title..."
            className="flex-1 rounded-xl border border-line bg-surface-elevated px-3 py-1.5 text-xs text-ink focus:border-accent-emerald focus:outline-none"
          />
          <select
            value={tag}
            onChange={(e) => setTag(e.target.value)}
            className="rounded-xl border border-line bg-surface-elevated px-2.5 py-1.5 text-xs text-ink"
          >
            <option>Notes</option>
            <option>Backend</option>
            <option>ML Notes</option>
            <option>Ideas</option>
          </select>
        </div>
        <textarea
          rows={2}
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Write a quick entry..."
          className="w-full resize-none rounded-xl border border-line bg-surface-elevated px-3 py-2 text-xs text-ink focus:border-accent-emerald focus:outline-none"
        />
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10.5px] text-subtle">
            {wordCount} words · {Math.max(1, Math.ceil(wordCount / 200))} min read
          </span>
          <button type="submit" className="btn-primary inline-flex items-center gap-1 rounded-xl px-3.5 py-1.5 text-xs font-semibold">
            <Plus className="h-3.5 w-3.5" />
            Publish Note
          </button>
        </div>
      </form>

      <div className="flex flex-wrap gap-1.5">
        {tags.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setFilter(t)}
            className={`rounded-full px-2.5 py-1 font-mono text-[10.5px] ${
              filter === t ? 'bg-orange-500/20 border border-orange-400/50 text-orange-300' : 'border border-line bg-surface text-muted'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="space-y-2 max-h-36 overflow-y-auto">
        {visible.map((n) => (
          <div key={n.id} className="rounded-xl border border-line bg-surface-elevated p-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-bold text-ink">{n.title}</p>
              <span className="font-mono text-[10px] text-rose-400">{n.tag}</span>
            </div>
            <p className="mt-1 text-[11.5px] text-muted">{n.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
