import type { ReactNode } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { PatSetting } from '../Settings/PatSetting';

// Data is read with the PAT (works when the repo is private), so ask for it first.
export function AuthGuard({ children }: { children: ReactNode }) {
  const { hasPat } = useAuth();
  if (hasPat) return <>{children}</>;
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <PatSetting onSaved={() => window.location.reload()} />
      </div>
    </div>
  );
}
