import { useTheme } from '../context/ThemeContext.tsx';

// ✅ Требование: компонент-кнопка, который меняет тему
export const ThemeToggle = () => {
  const { toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      style={{
        padding: '8px 16px',
        cursor: 'pointer',
        fontSize: '14px',
        borderRadius: '6px',
        border: '1px solid #ccc',
      }}
    >
      🌓 Переключить тему
    </button>
  );
};