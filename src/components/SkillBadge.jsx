const dotColors = {
  amber: 'bg-amber-500',
  orange: 'bg-orange-400',
  rose: 'bg-rose-400',
  gold: 'bg-yellow-500',
  emerald: 'bg-emerald-500',
};

export default function SkillBadge({ skill }) {
  return (
    <li className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-stone-50 px-3 py-1.5 text-sm font-medium text-stone-700 transition-colors dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200">
      <span
        className={`size-2 rounded-full ${dotColors[skill.color] ?? 'bg-stone-400'}`}
      />
      {skill.name}
    </li>
  );
}
