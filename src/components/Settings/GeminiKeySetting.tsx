import { useState } from 'react';
import { GEMINI_KEY_STORAGE } from '../../lib/gemini';

export function GeminiKeySetting() {
  const [hasKey, setHasKey] = useState(() => !!localStorage.getItem(GEMINI_KEY_STORAGE));
  const [value, setValue] = useState('');

  const save = () => {
    if (!value.trim()) return;
    localStorage.setItem(GEMINI_KEY_STORAGE, value.trim());
    setValue('');
    setHasKey(true);
  };
  const remove = () => {
    localStorage.removeItem(GEMINI_KEY_STORAGE);
    setHasKey(false);
  };

  return (
    <div>
      <h2 className="mb-1 text-sm font-semibold text-slate-700">Gemini API Key</h2>
      <p className="mb-4 text-xs text-slate-500">
        Used to parse uploaded statements and for AI insights. Stored only in this browser.
      </p>
      {hasKey && (
        <div className="mb-4 flex items-center gap-3 rounded-lg bg-emerald-50 px-3 py-2.5 text-sm">
          <span className="text-emerald-700">Key saved</span>
          <button onClick={remove} className="ml-auto text-xs text-slate-500 hover:text-rose-600">Remove</button>
        </div>
      )}
      <div className="flex gap-2">
        <input
          type="password"
          value={value}
          onChange={e => setValue(e.target.value)}
          placeholder={hasKey ? 'Enter new key to replace' : 'AIza…'}
          className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none"
        />
        <button
          onClick={save}
          disabled={!value.trim()}
          className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700 disabled:opacity-50"
        >
          Save
        </button>
      </div>
      <p className="mt-3 text-xs text-slate-400">Google AI Studio → Get API key</p>
    </div>
  );
}
