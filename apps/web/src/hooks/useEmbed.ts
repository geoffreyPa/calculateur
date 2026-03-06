import { useEffect, useState } from 'react';

export function useEmbed() {
  const [isEmbed, setIsEmbed] = useState(false);

  useEffect(() => {
    try {
      setIsEmbed(window.self !== window.top);
    } catch {
      setIsEmbed(true);
    }
  }, []);

  useEffect(() => {
    if (!isEmbed) return;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        window.parent.postMessage(
          { type: 'velocalc-resize', height: Math.ceil(entry.contentRect.height) },
          '*',
        );
      }
    });
    const el = document.getElementById('root');
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, [isEmbed]);

  return { isEmbed };
}
