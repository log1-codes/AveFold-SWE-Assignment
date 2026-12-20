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
      className="inline-flex size-[46px] shrink-0 items-center justify-center rounded-xl border border-stone-200 bg-white text-stone-600 transition hover:border-amber-400 hover:text-amber-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 active:scale-95 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-200 dark:hover:border-amber-400 dark:hover:text-amber-300"
    >
      <DownloadIcon className="size-4" />
    </button>
  );
}
