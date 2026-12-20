const dotColors = {
  sky: 'bg-sky-500',
  amber: 'bg-amber-500',
  cyan: 'bg-cyan-500',
  violet: 'bg-violet-500',
  emerald: 'bg-emerald-500',
};

export default function SkillBadge({ skill }) {
  return (
    <li className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-700 transition-colors dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
      <span
        className={`size-2 rounded-full ${dotColors[skill.color] ?? 'bg-slate-400'}`}
      />
      {skill.name}
    </li>
  );
}
