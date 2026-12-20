import Avatar from './Avatar.jsx';
import SkillsList from './SkillsList.jsx';

export default function ProfileCard({ profile }) {
  const { name, initials, role, location, bio, skills } = profile;

  return (
    <article className="w-full max-w-md overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/10">
      <div className="relative h-28 overflow-hidden bg-gradient-to-br from-indigo-500 via-purple-500 to-sky-400">
        <div className="absolute -top-12 -right-8 size-40 rounded-full border-[16px] border-white/15" />
        <div className="absolute -bottom-20 -left-10 size-44 rounded-full border-[16px] border-white/10" />
      </div>

      <div className="px-6 pb-7 sm:px-8">
        <Avatar initials={initials} />

        <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900">
          {name}
        </h1>
        <p className="mt-1 text-sm font-semibold text-indigo-600">{role}</p>
        <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-500">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className="size-4"
            aria-hidden="true"
          >
            <path
              d="M12 21s-6-5.2-6-10a6 6 0 1 1 12 0c0 4.8-6 10-6 10Z"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="12" cy="11" r="2.2" />
          </svg>
          {location}
        </p>

        <p className="mt-4 text-sm leading-relaxed text-slate-600">{bio}</p>

        <SkillsList skills={skills} />
      </div>
    </article>
  );
}
