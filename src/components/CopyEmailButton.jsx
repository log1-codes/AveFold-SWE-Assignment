import { useEffect, useRef, useState } from 'react';
import { CheckIcon, MailIcon } from './Icons.jsx';
import { copyText } from '../utils/clipboard.js';

export default function CopyEmailButton({ email, onNotify }) {
  const [copied, setCopied] = useState(false);
  const resetRef = useRef(null);

  useEffect(() => () => window.clearTimeout(resetRef.current), []);

  async function handleCopy() {
    const success = await copyText(email);

    if (!success) {
      onNotify('Could not copy — please select the email manually');
      return;
    }

    setCopied(true);
    onNotify('Email address copied to clipboard');
    window.clearTimeout(resetRef.current);
    resetRef.current = window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? 'Email copied to clipboard' : 'Copy email address'}
      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-stone-900 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-stone-900/20 transition hover:bg-stone-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 active:scale-[0.98] dark:bg-amber-400 dark:text-stone-950 dark:shadow-amber-900/10 dark:hover:bg-amber-300"
    >
      {copied ? <CheckIcon className="size-4" /> : <MailIcon className="size-4" />}
      {copied ? 'Copied' : 'Copy email'}
    </button>
  );
}
