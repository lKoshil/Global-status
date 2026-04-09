import { useState } from 'react';
import type { TodoAction } from '../reducers/todoReducer';

interface TodoInputProps {
  dispatch: React.Dispatch<TodoAction>;
}

export const TodoInput = ({ dispatch }: TodoInputProps) => {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      dispatch({ type: 'ADD_TODO', payload: text.trim() });
      setText('');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Новая задача..."
        style={{ flex: 1, padding: '8px', fontSize: '14px' }}
      />
      <button type="submit" style={{ padding: '8px 16px', cursor: 'pointer' }}>
        ➕ Добавить
      </button>
    </form>
  );
};