import { useState, useEffect, useCallback } from 'react';

export type Theme = 'dark' | 'light' | 'auto';
export type ColorScheme = 'blue' | 'purple' | 'green' | 'red' | 'orange';

export interface ThemeConfig {
  theme: Theme;
  colorScheme: ColorScheme;
  fontSize: 'small' | 'medium' | 'large';
  compactMode: boolean;
  animations: boolean;
  glassMorphism: boolean;
}

const defaultTheme: ThemeConfig = {
  theme: 'dark',
  colorScheme: 'blue',
  fontSize: 'medium',
  compactMode: false,
  animations: true,
  glassMorphism: true
};

const useTheme = () => {
  const [themeConfig, setThemeConfig] = useState<ThemeConfig>(() => {
    const saved = localStorage.getItem('insightpro-theme');
    if (saved) {
      try {
        return { ...defaultTheme, ...JSON.parse(saved) };
      } catch {
        return defaultTheme;
      }
    }
    return defaultTheme;
  });

  const [systemTheme, setSystemTheme] = useState<'dark' | 'light'>('dark');

  // Detect system theme
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    setSystemTheme(mediaQuery.matches ? 'dark' : 'light');

    const handleChange = (e: MediaQueryListEvent) => {
      setSystemTheme(e.matches ? 'dark' : 'light');
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Apply theme to document
  useEffect(() => {
    const root = document.documentElement;
    const effectiveTheme = themeConfig.theme === 'auto' ? systemTheme : themeConfig.theme;
    
    // Apply theme class
    root.className = root.className.replace(/theme-\w+/g, '');
    root.classList.add(`theme-${effectiveTheme}`);
    root.classList.add(`color-${themeConfig.colorScheme}`);
    
    // Apply CSS custom properties
    root.style.setProperty('--font-size', themeConfig.fontSize === 'small' ? '14px' : themeConfig.fontSize === 'large' ? '18px' : '16px');
    root.style.setProperty('--compact-mode', themeConfig.compactMode ? '1' : '0');
    root.style.setProperty('--animations', themeConfig.animations ? '1' : '0');
    root.style.setProperty('--glass-morphism', themeConfig.glassMorphism ? '1' : '0');
    
    // Apply color scheme
    const colorSchemes = {
      blue: {
        primary: '#6366f1',
        secondary: '#8b5cf6',
        accent: '#3b82f6'
      },
      purple: {
        primary: '#8b5cf6',
        secondary: '#ec4899',
        accent: '#a855f7'
      },
      green: {
        primary: '#10b981',
        secondary: '#059669',
        accent: '#22c55e'
      },
      red: {
        primary: '#ef4444',
        secondary: '#dc2626',
        accent: '#f87171'
      },
      orange: {
        primary: '#f59e0b',
        secondary: '#d97706',
        accent: '#fbbf24'
      }
    };

    const colors = colorSchemes[themeConfig.colorScheme];
    root.style.setProperty('--color-primary', colors.primary);
    root.style.setProperty('--color-secondary', colors.secondary);
    root.style.setProperty('--color-accent', colors.accent);
  }, [themeConfig, systemTheme]);

  // Save theme to localStorage
  useEffect(() => {
    localStorage.setItem('insightpro-theme', JSON.stringify(themeConfig));
  }, [themeConfig]);

  const updateTheme = useCallback((updates: Partial<ThemeConfig>) => {
    setThemeConfig(prev => ({ ...prev, ...updates }));
  }, []);

  const resetTheme = useCallback(() => {
    setThemeConfig(defaultTheme);
  }, []);

  const toggleTheme = useCallback(() => {
    const themes: Theme[] = ['dark', 'light', 'auto'];
    const currentIndex = themes.indexOf(themeConfig.theme);
    const nextIndex = (currentIndex + 1) % themes.length;
    updateTheme({ theme: themes[nextIndex] });
  }, [themeConfig.theme, updateTheme]);

  const toggleColorScheme = useCallback(() => {
    const colorSchemes: ColorScheme[] = ['blue', 'purple', 'green', 'red', 'orange'];
    const currentIndex = colorSchemes.indexOf(themeConfig.colorScheme);
    const nextIndex = (currentIndex + 1) % colorSchemes.length;
    updateTheme({ colorScheme: colorSchemes[nextIndex] });
  }, [themeConfig.colorScheme, updateTheme]);

  const toggleCompactMode = useCallback(() => {
    updateTheme({ compactMode: !themeConfig.compactMode });
  }, [themeConfig.compactMode, updateTheme]);

  const toggleAnimations = useCallback(() => {
    updateTheme({ animations: !themeConfig.animations });
  }, [themeConfig.animations, updateTheme]);

  const toggleGlassMorphism = useCallback(() => {
    updateTheme({ glassMorphism: !themeConfig.glassMorphism });
  }, [themeConfig.glassMorphism, updateTheme]);

  return {
    themeConfig,
    systemTheme,
    updateTheme,
    resetTheme,
    toggleTheme,
    toggleColorScheme,
    toggleCompactMode,
    toggleAnimations,
    toggleGlassMorphism
  };
};

export default useTheme;
