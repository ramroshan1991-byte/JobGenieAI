import React, { createContext, useContext, useEffect, useState } from 'react';
import { useAppStore } from '../store/appStore';

interface ThemeContextType {
  isDark: boolean;
  theme: 'dark' | 'light' | 'auto';
  colors: {
    bg: {
      primary: string;
      secondary: string;
      tertiary: string;
      hover: string;
    };
    text: {
      primary: string;
      secondary: string;
      accent: string;
    };
    border: string;
    input: string;
  };
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { theme } = useAppStore();
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    // Determine effective theme
    if (theme === 'auto') {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setIsDark(prefersDark);
    } else {
      setIsDark(theme === 'dark');
    }
  }, [theme]);

  const colors = isDark
    ? {
        bg: {
          primary: 'bg-dark-900',
          secondary: 'bg-dark-800',
          tertiary: 'bg-dark-700',
          hover: 'hover:bg-dark-700'
        },
        text: {
          primary: 'text-white',
          secondary: 'text-gray-400',
          accent: 'text-gray-300'
        },
        border: 'border-gray-700',
        input: 'bg-dark-700 border border-gray-600 text-white focus:border-blue-500'
      }
    : {
        bg: {
          primary: 'bg-white',
          secondary: 'bg-gray-50',
          tertiary: 'bg-gray-100',
          hover: 'hover:bg-gray-100'
        },
        text: {
          primary: 'text-gray-900',
          secondary: 'text-gray-600',
          accent: 'text-gray-500'
        },
        border: 'border-gray-200',
        input: 'bg-white border border-gray-300 text-gray-900 focus:border-blue-500'
      };

  return (
    <ThemeContext.Provider value={{ isDark, theme, colors }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};
