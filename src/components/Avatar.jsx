export default function Avatar({ initials }) {
  return (
    <div className="relative -mt-10 inline-flex" aria-hidden="true">
      <div className="grid size-20 place-items-center rounded-2xl border-4 border-white bg-gradient-to-br from-indigo-500 to-purple-600 text-2xl font-bold tracking-tight text-white shadow-lg shadow-indigo-900/20 dark:border-slate-900">
        {initials}
      </div>
      <span className="absolute -right-0.5 -bottom-0.5 size-4 rounded-full border-[3px] border-white bg-emerald-500 dark:border-slate-900" />
    </div>
  );
}
