import React, { useContext } from 'react';
import ThemeContext from '../context/ThemeContext'; // ThemeContext 가져오기
// #(선택사항) import { useTheme } from './ThemeProvider'; // ThemeContext에서 제공하는 커스텀 훅을 가져옴.
// ## 자식 컴포넌트 (소비)

const ThemedComponent = () => {
    // #(선택사항) useTheme 커스텀 훅을 호출하여 theme 상태 값과 토글 함수를 가져옴.
    // const { theme, toggleTheme } = useTheme();

    // #4. useContext 훅 사용하여 ThemeContext 값 직접 가져오기.
    const { theme, toggleTheme } = useContext(ThemeContext);
    return (
        <div
            style={{
                backgroundColor: theme === 'light' ? '#fff' : '#333',
                color: theme === 'light' ? '#000' : '#fff',
                padding: '20px',
                textAlign: 'center',
                border: '1px solid purple',
            }}
        >
            <h3>자식 컴포넌트</h3>
            <p>현재 테마: {theme}</p>
            <button onClick={toggleTheme}>테마 변경</button>
        </div>
    );
};

export default ThemedComponent;
