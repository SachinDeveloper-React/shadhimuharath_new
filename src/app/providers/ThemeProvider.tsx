import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from 'react';
import { Appearance, ColorSchemeName } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { darkTheme, lightTheme } from '@config/theme';
import { Theme, ThemeMode } from 'types';

interface ThemeContextType {
  theme: Theme;
  themeMode: ThemeMode;
  isDark: boolean;
  toggleTheme: () => void;
  setThemeMode: (mode: ThemeMode) => void;
  customizeTheme: (customTheme: Partial<Theme>) => void;
  resetTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
  initialTheme?: ThemeMode;
  customLightTheme?: Theme;
  customDarkTheme?: Theme;
  persistTheme?: boolean;
  storageKey?: string;
}

const THEME_STORAGE_KEY = '@app_theme_mode';

export const ThemeProvider: React.FC<ThemeProviderProps> = ({
  children,
  initialTheme = 'system',
  customLightTheme,
  customDarkTheme,
  persistTheme = true,
  storageKey = THEME_STORAGE_KEY,
}) => {
  const [themeMode, setThemeModeState] = useState<ThemeMode>(initialTheme);
  const [customTheme, setCustomTheme] = useState<Partial<Theme> | null>(null);
  const [systemColorScheme, setSystemColorScheme] = useState<ColorSchemeName>(
    Appearance.getColorScheme(),
  );

  // Load persisted theme mode on mount
  useEffect(() => {
    const loadPersistedTheme = async () => {
      if (!persistTheme) return;

      try {
        const savedTheme = await AsyncStorage.getItem(storageKey);
        if (savedTheme && ['light', 'dark', 'system'].includes(savedTheme)) {
          setThemeModeState(savedTheme as ThemeMode);
        }
      } catch (error) {
        console.warn('Failed to load theme from storage:', error);
      }
    };

    loadPersistedTheme();
  }, [persistTheme, storageKey]);

  // Listen to system appearance changes
  useEffect(() => {
    const subscription = Appearance.addChangeListener(({ colorScheme }) => {
      setSystemColorScheme(colorScheme);
    });

    return () => subscription?.remove();
  }, []);

  // Persist theme mode changes
  useEffect(() => {
    const persistThemeMode = async () => {
      if (!persistTheme) return;

      try {
        await AsyncStorage.setItem(storageKey, themeMode);
      } catch (error) {
        console.warn('Failed to persist theme to storage:', error);
      }
    };

    persistThemeMode();
  }, [themeMode, persistTheme, storageKey]);

  // Determine current theme
  const getCurrentTheme = (): Theme => {
    const baseLight = customLightTheme || lightTheme;
    const baseDark = customDarkTheme || darkTheme;

    let currentTheme: Theme;

    if (themeMode === 'system') {
      currentTheme = systemColorScheme === 'dark' ? baseDark : baseLight;
    } else {
      currentTheme = themeMode === 'dark' ? baseDark : baseLight;
    }

    // Apply custom theme overrides
    if (customTheme) {
      return {
        ...currentTheme,
        ...customTheme,
        colors: { ...currentTheme.colors, ...customTheme.colors },
        typography: { ...currentTheme.typography, ...customTheme.typography },
        spacing: { ...currentTheme.spacing, ...customTheme.spacing },
        borderRadius: {
          ...currentTheme.borderRadius,
          ...customTheme.borderRadius,
        },
        shadows: { ...currentTheme.shadows, ...customTheme.shadows },
      };
    }

    return currentTheme;
  };

  const theme = getCurrentTheme();
  const isDark = theme.mode === 'dark';

  const toggleTheme = () => {
    if (themeMode === 'system') {
      setThemeModeState('light');
    } else if (themeMode === 'light') {
      setThemeModeState('dark');
    } else {
      setThemeModeState('light');
    }
  };

  const setThemeMode = (mode: ThemeMode) => {
    setThemeModeState(mode);
  };

  const customizeTheme = (newCustomTheme: Partial<Theme>) => {
    setCustomTheme(newCustomTheme);
  };

  const resetTheme = () => {
    setCustomTheme(null);
  };

  const contextValue: ThemeContextType = {
    theme,
    themeMode,
    isDark,
    toggleTheme,
    setThemeMode,
    customizeTheme,
    resetTheme,
  };

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
};

// Hook to use theme
export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

// Utility hooks
export const useThemeColors = () => {
  const { theme } = useTheme();
  return theme.colors;
};

export const useThemeTypography = () => {
  const { theme } = useTheme();
  return theme.typography;
};

export const useThemeSpacing = () => {
  const { theme } = useTheme();
  return theme.spacing;
};

// Styled components helpers
export const createThemedStyles = <T extends Record<string, any>>(
  styleFactory: (theme: Theme) => T,
) => {
  return (): T => {
    const { theme } = useTheme();
    return styleFactory(theme);
  };
};
