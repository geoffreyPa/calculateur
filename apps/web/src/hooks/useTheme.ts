import { useEffect } from 'react';

interface ThemeConfig {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  backgroundColor: string;
  fontFamily: string;
  borderRadius: string;
  customCSS?: string | null;
  faviconUrl?: string | null;
  name?: string;
}

export function useTheme(config: ThemeConfig | null) {
  useEffect(() => {
    if (!config) return;

    const root = document.documentElement;
    root.style.setProperty('--color-primary', config.primaryColor);
    root.style.setProperty('--color-secondary', config.secondaryColor);
    root.style.setProperty('--color-accent', config.accentColor);
    root.style.setProperty('--color-bg', config.backgroundColor);
    root.style.setProperty('--font-family', `'${config.fontFamily}', 'DM Sans', sans-serif`);
    root.style.setProperty('--border-radius', config.borderRadius);

    // Custom CSS
    const existing = document.getElementById('client-custom-css');
    if (existing) existing.remove();
    if (config.customCSS) {
      const style = document.createElement('style');
      style.id = 'client-custom-css';
      style.textContent = config.customCSS;
      document.head.appendChild(style);
    }

    // Favicon
    if (config.faviconUrl) {
      const favicon = document.getElementById('favicon') as HTMLLinkElement | null;
      if (favicon) favicon.href = config.faviconUrl;
    }

    // Title
    if (config.name) document.title = `${config.name} — Leasing Vélo Électrique`;
  }, [config]);
}
