import React from 'react';

interface InputFieldProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const InputField: React.FC<InputFieldProps> = ({ value, onChange }) => {
  return (
    <input
      type="text"
      value={value}
      onChange={onChange}
      placeholder="Введите текст здесь..."
      style={{
        width: '100%',
        padding: '10px',
        fontSize: '16px',
        border: '2px solid #4a90e2',
        borderRadius: '6px',
        outline: 'none',
      }}
    />
  );
};