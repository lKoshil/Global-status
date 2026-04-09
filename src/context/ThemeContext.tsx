import { createContext, useContext, useState, ReactNode, useEffect } from 'react';

// Типы темы
export type Theme = 'light' | 'dark';

// Форма значения контекста
interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

// Создаём контекст
export const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// Провайдер
interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider = ({ children }: ThemeProviderProps) => {
  const [theme, setTheme] = useState<Theme>('light');

  // Применяем тему к документу
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Функция переключения
  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// Кастомный хук
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme должен использоваться внутри ThemeProvider');
  }
  return context;
};