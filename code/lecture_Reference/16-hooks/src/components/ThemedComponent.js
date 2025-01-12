import React from 'react';
import { useTheme } from './ThemeContext';

const ThemedComponent = () => {
    const { theme, toggleTheme } = useTheme();

    return (
        <div
            style={{
                backgroundColor: theme === 'light' ? '#fff' : '#333',
                color: theme === 'light' ? '#000' : '#fff',
                padding: '20px',
                textAlign: 'center',
            }}
        >
            <p>현재 테마: {theme}</p>
            <button onClick={toggleTheme}>테마 변경</button>
        </div>
    );
};

export default ThemedComponent;
