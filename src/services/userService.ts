const STORAGE_KEY = 'app_user';

export interface User {
  name: string;
  email: string;
}

export const userService = {
  // ✅ Сохраняет пользователя в localStorage
  save: (user: User): void => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    } catch (e) {
      console.error('Ошибка сохранения пользователя:', e);
    }
  },

  // ✅ Получает пользователя из localStorage
  get: (): User | null => {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : null;
    } catch (e) {
      console.error('Ошибка чтения пользователя:', e);
      return null;
    }
  },

  // ✅ Удаляет пользователя из localStorage
  remove: (): void => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      console.error('Ошибка удаления пользователя:', e);
    }
  },
};