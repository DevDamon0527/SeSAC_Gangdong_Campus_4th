import React, { useState } from 'react';

const SayFunction = () => {
    console.log(useState('Welcome!')); // 초기 상태 값 설정 후, 반환 값 출력 // 임시 저장 용도로 사용 가능

    /**
     * const [a, b] = useState(""); 형태
     * a : state에 저장할 자료.
     * b : state 변경을 도와주는 함수
     * useState('') : 상태 초기값, (숫자, 문자, 배열 등 값의 형태는 자유로움)
     */
    const [message, setMessage] = useState('welcome');
    // message: 메세지 현재 상태
    // setMessage() : message state 값을 바꾸는 함수.

    const onClickEnter = () => {
        setMessage('안녕하세요!');
    };
    const onClickLeave = () => {
        setMessage('안녕히가세요~');
    };

    const handleClick = () => {
        // currentMessage = 호출 시점의 message 상태 값 나타냄.
        // ㄴ setMessage에 함수형 업데이트를 위한 콜백 함수가 전달됨.
        setMessage((currentMessage) => {
            return currentMessage === 'welcome' ? '안녕하세요' : 'Hi';
        });
    };
    return (
        <>
            {/* 
                - HTML : onclick="onClickEvent()" -> 문자열 형식의 호출문 등록
                - JS : addEventListener('click', onClickEvent) -> 괄호를 없애 함수를 바로 실행하지 않고, 클릭 발생 했을 때 함수가 호출되도록 함.
                - React : onClick={onClickEvent} -> JS와 동일
            */}
            <div>SayFunction</div>
            <button onClick={onClickEnter}>입장</button>
            <button onClick={onClickLeave}>퇴장</button>
            <button onClick={handleClick}>Hi로 바꾸기</button>
            <h1>{message}</h1>
        </>
    );
};

export default SayFunction;
