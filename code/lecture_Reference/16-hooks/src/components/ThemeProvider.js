import React, { useState, useContext } from 'react';
import ThemeContext from '../context/ThemeContext';
//  ## 조상 컴포넌트 (제공)

// #2. Provider 컴포넌트 정의
// ThemeProvider는 자식 컴포넌트(children)에게 ThemeContext의 값을 전달하는 역할을 한다.
export const ThemeProvider = ({ children }) => {
    // theme 상태 관리
    const [theme, setTheme] = useState('light');

    // 테마를 토글(light/dark) 하는 함수 정의
    const toggleTheme = () => {
        setTheme((current) => (current === 'light' ? 'dark' : 'light'));
    };

    return (
        <div style={{ padding: '10px', border: '1px solid blue' }}>
            {/* 
            #3. .Context객체.Provider로 감싸서 하위 컴포넌트에 값 전달.
            value로 전달하는 객체에는 theme 상태 값과 토글 함수가 포함. 
            위치 : 공유할 값이 필요한 범위를 감싸는 역할
            (참고) : 다른 내용도 감싸면 같이 영향을 받음.
        */}

            <h1>조상 컴포넌트</h1>

            <ThemeContext.Provider value={{ theme, toggleTheme }}>
                {children}
            </ThemeContext.Provider>

            {/* // (참고)
                // - {children}에 포함된 모든 컴포넌트들이 Context의 영향을 받기 때문에,
                // Provider의 value가 변경되면 {children} 내부에 있는 모든 컴포넌트들이 리렌더링 됨.
                // - Context는 값이 변경될 때마다 이를 구독하고 있는 모든 하위 컴포넌트를 리렌더링함.

                // - *리렌더링 방지 방법
                // - 1) Context 분리
                <ThemeStateContext.Provider value={theme}>
                <ThemeActionContext.Provider value={toggleTheme}>
                    {children}
                </ThemeActionContext.Provider>
                </ThemeStateContext.Provider>
            */}
        </div>
    );
};

// #(선택). Context 값 가져오기 위한 커스텀 훅
// useContext를 활용하여 ThemeContext의 값을 반환하는 커스텀 훅.
// export const useTheme = () => useContext(ThemeContext);
