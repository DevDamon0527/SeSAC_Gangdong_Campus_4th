import React, { useState, useCallback, useRef } from 'react';

// useCallback
// - 매번 함수를 생성하지 않고, 함수를 기억해두었다가 필요할 때마다 함수를 재사용
export default function UseCallbackEx() {
    const [text, setText] = useState('');
    const prevRef = useRef(); // 이전 함수 참조값 저장용 - 리렌더링 되어도 값을 유지하는 ref 객체.
    // (참고)
    // 형식만 습득.

    // [before]
    // text 상태가 업데이트 되면 = 컴포넌트 리랜더링 = 코드를 다시 읽음
    // = onChangeText 함수도 다시 생성 (js func는 object type. 참조하는 주소 값이 변경)
    // => 불필요한 작업!
    // const onChangeText = (e) => {
    //     console.log('일하는 중!');
    //     setText(e.target.value);
    // };

    // [after]
    // useCallback 훅으로 함수를 기억해서
    // 컴포넌트가 리랜더링 되어도, 의존성 배열에 있는 값이 바뀌지 않는한 기존 함수를 재사용
    const onChangeText = useCallback((e) => {
        console.log('일하는 중!');
        setText(e.target.value);
    }, []);

    // (?) 함수 참조값 비교
    console.log('함수 참조값이 같은가?:', prevRef.current === onChangeText);
    // true: useCallback 덕분에 함수가 새로 생성되지 않고 기존 함수를 재사용한 것.
    // false: useCallback을 사용하지 않으면 리렌더링할 때마다 새로운 함수가 생성되어 참조값이 달라지는 것.

    prevRef.current = onChangeText; // 이전 참조값 업데이트 -> 새로운 참조값과 비교!
    return (
        <div>
            <h1>useCallback ex</h1>
            <h3>일반적</h3>
            <input type="text" onChange={onChangeText} />
            <div>작성한 값: {text || '없음'}</div>
        </div>
    );
}
// (참고)
// useCallback 사용 상황.
// 자식 컴포넌트에 함수를 Props로 전달할 때
