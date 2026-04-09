import type { User } from '../services/userService';

interface UserCardProps {
  user: User;
  onRemove: () => void;
}

export const UserCard = ({ user, onRemove }: UserCardProps) => (
  <div style={{
    border: '1px solid #ddd',
    padding: '16px',
    borderRadius: '8px',
    backgroundColor: '#fafafa'
  }}>
    <h3 style={{ margin: '0 0 8px 0' }}>👤 {user.name}</h3>
    <p style={{ margin: '0 0 12px 0', color: '#555' }}>📧 {user.email}</p>
    <button
      onClick={onRemove}
      style={{
        background: '#ff4d4f',
        color: '#fff',
        border: 'none',
        padding: '6px 12px',
        borderRadius: '4px',
        cursor: 'pointer',
      }}
    >
      🗑 Удалить пользователя
    </button>
  </div>
);