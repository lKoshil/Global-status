import { useState, useReducer } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { ThemeToggle } from './components/ThemeToggle';
import { ThemeDisplay } from './components/ThemeDisplay';
import { InputField } from './components/InputField';
import { Preview } from './components/Preview';
import { todoReducer } from './reducers/todoReducer';
import type { TodoAction } from './reducers/todoReducer'; // ⚠️ type-import для verbatimModuleSyntax
import { TodoInput } from './components/TodoInput';
import { TodoList } from './components/TodoList';
import { UserProfileSection } from './components/UserProfileSection';

function App() {
  // Задание 1: Поднятие состояния
  const [text, setText] = useState('');
  
  // Задание 3: useReducer для задач
  const [todos, dispatch] = useReducer(todoReducer, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setText(e.target.value);
  };

  return (
    <ThemeProvider>
      <div style={{
        padding: '40px',
        fontFamily: 'system-ui, sans-serif',
        maxWidth: '700px',
        margin: '0 auto'
      }}>
        <h1>✅ Все задания вместе</h1>

        {/* Задание 2: Context */}
        <section style={{ marginBottom: '30px', padding: '20px', border: '2px solid #4a90e2', borderRadius: '8px' }}>
          <h2 style={{ marginTop: 0 }}>🎨 Задание 2: Context для темы</h2>
          <ThemeDisplay />
          <ThemeToggle />
        </section>

        {/* Задание 1: Поднятие состояния */}
        <section style={{ marginBottom: '30px', padding: '20px', border: '2px solid #50c878', borderRadius: '8px' }}>
          <h2 style={{ marginTop: 0 }}>📤 Задание 1: Поднятие состояния</h2>
          <InputField value={text} onChange={handleChange} />
          <Preview text={text} />
        </section>

        {/* Задание 3: useReducer */}
        <section style={{ marginBottom: '30px', padding: '20px', border: '2px solid #ffa500', borderRadius: '8px' }}>
          <h2 style={{ marginTop: 0 }}>📝 Задание 3: useReducer для задач</h2>
          <TodoInput dispatch={dispatch} />
          <TodoList todos={todos} dispatch={dispatch} />
        </section>

        {/* Задание 4: Сервис пользователя */}
        <section style={{ padding: '20px', border: '2px solid #9b59b6', borderRadius: '8px' }}>
          <h2 style={{ marginTop: 0 }}>👤 Задание 4: Сервис для хранения пользователя</h2>
          <UserProfileSection />
        </section>
      </div>
    </ThemeProvider>
  );
}

export default App;