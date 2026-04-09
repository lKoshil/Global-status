import React from 'react';

interface PreviewProps {
  text: string;
}

export const Preview: React.FC<PreviewProps> = ({ text }) => {
  return (
    <div
      style={{
        marginTop: '16px',
        padding: '12px',
        backgroundColor: '#f5f5f5',
        border: '1px solid #ddd',
        borderRadius: '6px',
        minHeight: '44px',
        fontSize: '15px',
        color: '#333',
      }}
    >
      {text.trim() === '' ? 'Здесь появится ваш текст...' : text}
    </div>
  );
};