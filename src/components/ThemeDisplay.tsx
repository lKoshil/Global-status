import { useTheme } from '../context/ThemeContext';

// ✅ Требование: компонент, который просто отображает текущую тему
export const ThemeDisplay = () => {
  const { theme } = useTheme();

  return (
    <p style={{ fontSize: '16px', fontWeight: 500 }}>
      🎨 Текущая тема: <strong>{theme}</strong>
    </p>
  );
};