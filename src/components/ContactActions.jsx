import CopyEmailButton from './CopyEmailButton.jsx';
import DownloadContactButton from './DownloadContactButton.jsx';
import Toast from './Toast.jsx';
import { useToast } from '../hooks/useToast.js';

export default function ContactActions({ profile }) {
  const { email } = profile;
  const { message, showToast } = useToast();

  return (
    <section className="mt-6 border-t border-stone-200 pt-5 dark:border-stone-800">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-stone-500 dark:text-stone-400">
        Get in touch
      </p>
      <a
        href={`mailto:${email}`}
        className="mt-1.5 block truncate text-sm text-stone-700 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 dark:text-stone-200"
      >
        {email}
      </a>
      <div className="mt-3 flex gap-2">
        <div className="min-w-0 flex-1">
          <CopyEmailButton email={email} onNotify={showToast} />
        </div>
        <DownloadContactButton profile={profile} onNotify={showToast} />
      </div>
      <Toast message={message} />
    </section>
  );
}
