import { CheckIcon } from './Icons.jsx';

export default function Toast({ message }) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full bg-slate-900 px-4 py-2.5 text-sm font-medium text-white shadow-xl shadow-slate-900/25 dark:bg-white dark:text-slate-900"
    >
      <CheckIcon className="size-4 text-emerald-400 dark:text-emerald-600" />
      {message}
    </div>
  );
}
