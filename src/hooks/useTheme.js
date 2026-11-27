import { useEffect, useState } from 'react';

const STORAGE_KEY = 'portfolio-theme';

function getSystemPrefersDark() {
  if (typeof window === 'undefined') return true;
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

/**
 * Manages 'light' | 'dark' | 'system' theme preference with localStorage persistence.
 */
export function useTheme() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'system';
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === 'light' || saved === 'dark' || saved === 'system' ? saved : 'system';
  });

  const [resolvedTheme, setResolvedTheme] = useState(() => {
    if (theme === 'system') return getSystemPrefersDark() ? 'dark' : 'light';
    return theme;
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const applyTheme = () => {
      const nextResolved =
        theme === 'system' ? (mediaQuery.matches ? 'dark' : 'light') : theme;
      setResolvedTheme(nextResolved);

      const root = document.documentElement;
      root.classList.toggle('dark', nextResolved === 'dark');
      root.style.colorScheme = nextResolved;
    };

    applyTheme();
    localStorage.setItem(STORAGE_KEY, theme);

    if (theme === 'system') {
      mediaQuery.addEventListener('change', applyTheme);
      return () => mediaQuery.removeEventListener('change', applyTheme);
    }
    return undefined;
  }, [theme]);

  return { theme, setTheme, resolvedTheme };
}

