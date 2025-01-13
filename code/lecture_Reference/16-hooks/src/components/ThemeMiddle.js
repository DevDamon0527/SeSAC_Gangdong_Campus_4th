import React from 'react';
import ThemedComponent from './ThemedComponent';
// ## 부모 컴포넌트

// prop drilling을 의도적으로 시뮬레이션하기 위한 컴포넌트
const ThemeMiddle = () => {
    return (
        <div style={{ padding: '10px', border: '1px solid red' }}>
            <h3>부모 컴포넌트(중간 다리)</h3>
            {/* 실제로는 prop을 직접 전달하지 않지만, 중간 위치에 컴포넌트를 추가하여 구조를 복잡하게 만듦 */}
            <ThemedComponent />
        </div>
    );
};

export default ThemeMiddle;
