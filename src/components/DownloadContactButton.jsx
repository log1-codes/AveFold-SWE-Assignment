import { DownloadIcon } from './Icons.jsx';
import { downloadVCard } from '../utils/vcard.js';

export default function DownloadContactButton({ profile, onNotify }) {
  function handleDownload() {
    downloadVCard(profile);
    onNotify('Contact card downloaded');
  }

  return (
    <button
      type="button"
      onClick={handleDownload}
      aria-label="Download contact card (.vcf)"
      title="Download contact card (.vcf)"
      className="inline-flex size-[46px] shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:border-indigo-300 hover:text-indigo-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 active:scale-95 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-indigo-500 dark:hover:text-indigo-300"
    >
      <DownloadIcon className="size-4" />
    </button>
  );
}
