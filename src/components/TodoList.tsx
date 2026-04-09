import type { Todo, TodoAction } from '../reducers/todoReducer';
import { TodoItem } from './TodoItem';

interface TodoListProps {
  todos: Todo[];
  dispatch: React.Dispatch<TodoAction>;
}

export const TodoList = ({ todos, dispatch }: TodoListProps) => {
  if (todos.length === 0) {
    return <p style={{ color: '#888', textAlign: 'center' }}>Задач пока нет</p>;
  }

  return (
    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
      {todos.map(todo => (
        <TodoItem key={todo.id} todo={todo} dispatch={dispatch} />
      ))}
    </ul>
  );
};