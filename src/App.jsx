import ProfileCard from './components/ProfileCard.jsx';
import ThemeToggle from './components/ThemeToggle.jsx';
import { useTheme } from './hooks/useTheme.js';
import { profile } from './data/profile.js';

export default function App() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-stone-100 p-4 transition-colors duration-300 dark:bg-stone-950 sm:p-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -left-32 size-[28rem] rounded-full bg-amber-200/50 blur-3xl dark:bg-amber-500/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -bottom-40 size-[28rem] rounded-full bg-orange-200/40 blur-3xl dark:bg-orange-500/10"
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
