import type { Todo, TodoAction } from '../reducers/todoReducer';

interface TodoItemProps {
  todo: Todo;
  dispatch: React.Dispatch<TodoAction>;
}

export const TodoItem = ({ todo, dispatch }: TodoItemProps) => {
  return (
    <li style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '10px',
      borderBottom: '1px solid #eee',
      textDecoration: todo.completed ? 'line-through' : 'none',
      opacity: todo.completed ? 0.6 : 1,
    }}>
      <span
        onClick={() => dispatch({ type: 'TOGGLE_TODO', payload: todo.id })}
        style={{ cursor: 'pointer', flex: 1 }}
      >
        {todo.text}
      </span>
      <button
        onClick={() => dispatch({ type: 'DELETE_TODO', payload: todo.id })}
        style={{
          background: '#ff4d4f',
          color: '#fff',
          border: 'none',
          padding: '4px 8px',
          borderRadius: '4px',
          cursor: 'pointer',
        }}
      >
        🗑 Удалить
      </button>
    </li>
  );
};