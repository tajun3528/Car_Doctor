import { useEffect, useRef, useState } from "react";

/**
 * Tracks whether an <img> failed to load, including failures that happen
 * during server rendering, before React attaches the onError handler.
 */
export function useImageFailed() {
  const ref = useRef<HTMLImageElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  return { ref, failed, onError: () => setFailed(true) };
}
