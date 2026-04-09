import { useState, useEffect } from 'react';
import { userService, type User } from '../services/userService';
import { UserForm } from './UserForm';
import { UserCard } from './UserCard';

export const UserProfileSection = () => {
  const [user, setUser] = useState<User | null>(null);

  // Загружаем из localStorage при первом рендере
  useEffect(() => {
    setUser(userService.get());
  }, []);

  const handleAdd = (newUser: User) => {
    userService.save(newUser);
    setUser(newUser);
  };

  const handleRemove = () => {
    userService.remove();
    setUser(null);
  };

  return (
    <div>
      {user ? (
        <UserCard user={user} onRemove={handleRemove} />
      ) : (
        <UserForm onAdd={handleAdd} />
      )}
    </div>
  );
};