import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import theme from './theme';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Load theme preference on mount
  useEffect(() => {
    loadThemePreference();
  }, []);

  const loadThemePreference = async () => {
    try {
      const saved = await AsyncStorage.getItem('themePreference');
      if (saved !== null) {
        setIsDarkMode(saved === 'dark');
      }
    } catch (e) {
      console.log('Error loading theme preference:', e);
    }
  };

  const toggleTheme = async () => {
    try {
      const newMode = !isDarkMode;
      setIsDarkMode(newMode);
      await AsyncStorage.setItem('themePreference', newMode ? 'dark' : 'light');
    } catch (e) {
      console.log('Error saving theme preference:', e);
    }
  };

  const getColors = () => {
    if (isDarkMode) {
      return {
        primary: '#0B3D91',
        primaryDark: '#0E7CCC',
        background: '#1A1A2E',
        card: '#16213E',
        text: '#FFFFFF',
        muted: '#A0A0A0',
        border: '#2D3E5F',
        danger: '#E04B4B',
        subtle: '#0F1729',
        success: '#3ac569',
      };
    }
    return {
      primary: '#0B3D91',
      primaryDark: '#0E7CCC',
      background: '#F6F9FC',
      card: '#FFFFFF',
      text: '#09203F',
      muted: '#556877',
      border: '#E6EDF6',
      danger: '#E04B4B',
      subtle: '#FBFDFF',
      success: '#3ac569',
    };
  };

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleTheme, colors: getColors() }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useAppTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    // Provide a safe fallback so components don't crash if rendered outside ThemeProvider
    return {
      isDarkMode: false,
      toggleTheme: () => {},
      colors: theme.colors || {
        primary: '#0B3D91',
        primaryDark: '#0E7CCC',
        background: '#F6F9FC',
        card: '#FFFFFF',
        text: '#09203F',
        muted: '#556877',
        border: '#E6EDF6',
        danger: '#E04B4B',
        subtle: '#FBFDFF',
        success: '#3ac569',
      },
    };
  }
  return context;
};
