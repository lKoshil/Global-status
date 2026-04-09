import { useState } from 'react';
import type { User } from '../services/userService';

interface UserFormProps {
  onAdd: (user: User) => void;
}

export const UserForm = ({ onAdd }: UserFormProps) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && email.trim()) {
      onAdd({ name: name.trim(), email: email.trim() });
      setName('');
      setEmail('');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
      <input
        placeholder="Имя"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{ padding: '8px', fontSize: '14px' }}
      />
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{ padding: '8px', fontSize: '14px' }}
      />
      <button type="submit" style={{ padding: '8px 12px', cursor: 'pointer', fontSize: '14px' }}>
        ➕ Сохранить пользователя
      </button>
    </form>
  );
};