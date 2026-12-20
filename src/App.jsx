import ProfileCard from './components/ProfileCard.jsx';
import ThemeToggle from './components/ThemeToggle.jsx';
import { useTheme } from './hooks/useTheme.js';
import { profile } from './data/profile.js';

export default function App() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-slate-100 p-4 transition-colors duration-300 dark:bg-slate-950 sm:p-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-32 size-96 rounded-full bg-indigo-300/30 blur-3xl dark:bg-indigo-700/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -bottom-32 size-96 rounded-full bg-sky-300/30 blur-3xl dark:bg-sky-700/20"
      />

      <div className="absolute top-4 right-4 z-10 sm:top-8 sm:right-8">
        <ThemeToggle isDark={isDark} onToggle={toggleTheme} />
      </div>

      <div className="relative w-full max-w-md">
        <ProfileCard profile={profile} />
      </div>
    </main>
  );
}
