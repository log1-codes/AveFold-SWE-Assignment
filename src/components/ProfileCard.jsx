import Avatar from './Avatar.jsx';
import SkillsList from './SkillsList.jsx';
import ContactActions from './ContactActions.jsx';
import { PinIcon } from './Icons.jsx';

export default function ProfileCard({ profile }) {
  const { name, initials, role, location, bio, skills, email } = profile;

  return (
    <article className="w-full overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/10 transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/40">
      <div className="relative h-28 overflow-hidden bg-gradient-to-br from-indigo-500 via-purple-500 to-sky-400">
        <div className="absolute -top-12 -right-8 size-40 rounded-full border-[16px] border-white/15" />
        <div className="absolute -bottom-20 -left-10 size-44 rounded-full border-[16px] border-white/10" />
      </div>

      <div className="px-6 pb-7 sm:px-8">
        <Avatar initials={initials} />

        <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          {name}
        </h1>
        <p className="mt-1 text-sm font-semibold text-indigo-600 dark:text-indigo-400">
          {role}
        </p>
        <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
          <PinIcon className="size-4" />
          {location}
        </p>

        <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {bio}
        </p>

        <SkillsList skills={skills} />
        <ContactActions email={email} />
      </div>
    </article>
  );
}
