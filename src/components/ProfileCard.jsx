import Avatar from './Avatar.jsx';
import SkillsList from './SkillsList.jsx';
import ContactActions from './ContactActions.jsx';
import { PinIcon } from './Icons.jsx';

export default function ProfileCard({ profile }) {
  const { name, initials, role, location, bio, skills } = profile;

  return (
    <article className="w-full overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-2xl shadow-stone-900/10 transition-colors duration-300 dark:border-stone-800 dark:bg-stone-900 dark:shadow-black/40">
      <div className="relative h-28 overflow-hidden bg-gradient-to-br from-amber-100 via-orange-50 to-stone-100 dark:from-amber-950/40 dark:via-stone-800 dark:to-stone-900">
        <div className="absolute -top-12 -right-8 size-40 rounded-full border-[16px] border-amber-300/40 dark:border-amber-500/10" />
        <div className="absolute -bottom-20 -left-10 size-44 rounded-full border-[16px] border-amber-200/40 dark:border-amber-500/[0.07]" />
      </div>

      <div className="px-6 pb-7 sm:px-8">
        <Avatar initials={initials} />

        <h1 className="mt-4 text-2xl font-bold tracking-tight text-stone-900 dark:text-white">
          {name}
        </h1>
        <p className="mt-1 text-sm font-semibold text-amber-700 dark:text-amber-400">
          {role}
        </p>
        <p className="mt-2 flex items-center gap-1.5 text-sm text-stone-500 dark:text-stone-400">
          <PinIcon className="size-4" />
          {location}
        </p>

        <p className="mt-4 text-sm leading-relaxed text-stone-600 dark:text-stone-300">
          {bio}
        </p>

        <SkillsList skills={skills} />
        <ContactActions profile={profile} />
      </div>
    </article>
  );
}
