import { useCallback, useEffect, useRef, useState } from 'react';

/** A tiny transient-message helper used to confirm user actions. */
export function useToast(duration = 2400) {
  const [message, setMessage] = useState(null);
  const timeoutRef = useRef(null);

  const showToast = useCallback(
    (text) => {
      setMessage(text);
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = window.setTimeout(() => setMessage(null), duration);
    },
    [duration],
  );

  useEffect(() => () => window.clearTimeout(timeoutRef.current), []);

  return { message, showToast };
}
