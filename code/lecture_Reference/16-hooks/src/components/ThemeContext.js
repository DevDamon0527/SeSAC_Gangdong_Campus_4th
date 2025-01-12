import React, { createContext, useState, useContext } from 'react';

// Context 생성
const ThemeContext = createContext();

// Provider 컴포넌트 정의
export const ThemeProvider = ({ children }) => {
    const [theme, setTheme] = useState('light');

    const toggleTheme = () => {
        setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
    };

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};

// Context 값 가져오기 위한 커스텀 훅
export const useTheme = () => useContext(ThemeContext);
