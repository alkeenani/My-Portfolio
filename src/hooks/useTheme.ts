import { useState, useEffect } from 'react';

type Theme = 'light' | 'dark';

const initialTheme = (): Theme => {
  const stored = localStorage.getItem('theme');
  // The old 'winter' theme was dropped in the redesign; fall back to light.
  return stored === 'dark' ? 'dark' : 'light';
};

export const useTheme = () => {
  const [theme, setTheme] = useState<Theme>(initialTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return { theme, toggleTheme };
};
