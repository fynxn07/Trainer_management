import { useState } from 'react';
import { X } from 'lucide-react';
import { inputClass } from '@/components/ui/Field';

// Tag input for PendingStudent names (kind = fee | dropout).
export default function PendingNames({ label, names, onChange }) {
  const [draft, setDraft] = useState('');
  const add = () => {
    const v = draft.trim();
    if (v && !names.includes(v)) onChange([...names, v]);
    setDraft('');
  };
  return (
    <div className="sm:col-span-2">
      <span className="mb-1 block text-sm font-medium text-slate-700">{label}</span>
      <div className="mb-2 flex flex-wrap gap-2">
        {names.map((n) => (
          <span key={n} className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
            {n}
            <button type="button" aria-label={`Remove ${n}`} onClick={() => onChange(names.filter((x) => x !== n))}><X className="h-3 w-3" /></button>
          </span>
        ))}
      </div>
      <input className={inputClass} placeholder="Type a name and press Enter" value={draft}
        onChange={(e) => setDraft(e.target.value)} 
        onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); add(); } }} />
    </div>
  );
}
