import SkillBadge from './SkillBadge.jsx';

export default function SkillsList({ skills }) {
  return (
    <section aria-labelledby="skills-heading" className="mt-6">
      <h2
        id="skills-heading"
        className="text-xs font-semibold uppercase tracking-[0.14em] text-stone-500 dark:text-stone-400"
      >
        Technical skills
      </h2>
      <ul className="mt-3 flex flex-wrap gap-2">
        {skills.map((skill) => (
          <SkillBadge key={skill.name} skill={skill} />
        ))}
      </ul>
    </section>
  );
}
