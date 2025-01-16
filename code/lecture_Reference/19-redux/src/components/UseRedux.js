import React, { useState } from 'react';
import '../styles/Box.css';

// *Redux
// - 상태 관리 라이브러리 (= 패키지 설치)

/**
 * (참고)
 * 디렉토리 구조
 * src/
 *  ㄴ  store/
 *      ㄴ  index.js    # Redux store 설정
 *      ㄴ  actions.js  # 액션 정의
 *      ㄴ  reducers.js # 리듀서 정의
 *  ㄴ  components/     # React 컴포넌트
 *      ㄴ  Counter.js
 *  ㄴ  App.js          # 최상위 컴포넌트
 */

/**
 * [핵심 특징]
 * 1. 단일 스토어
 *  - 애플리케이션의 전체 상태는 하나의 스토어(Store)안에 저장됨.
 *  - 모든 상태가 중앙집중화된 스토어에 저장되기 때문에, 한 곳에서 관리되며 일관성을 유지.
 *
 * 2. 상태는 읽기 전용
 *  - 상태는 직접 수정할 수 없으며, 상태를 변경하려면 액션(Action)을 통해서만 가능.
 *  - 상태를 변경하려는 의도를 설명하려는 액션을 스토어에 전달하면 , 스토어는 리듀서를 통해 새로운 상태 생성
 *      - 액션 -> 스토어 -> 리듀서 => 새로운 상태 생성
 *
 * 3. 변경은 순수 함수로 이루어진다.
 *  - 상태를 변경하는 로직은 순수 함수인 리듀서로 정의됨.
 *    ㄴ 순수 함수 : 동일한 입력값 -> 동일한 출력값 반환
 *  - 이 과정에서 상태는 직접 수정되지 않고, 새로운 상태 객체가 반환됨.
 */

export default function UseRedux() {
    return (
        <div>
            <h1>UseRedux</h1>
            <h2>Redux 사용!</h2>
            <Box1 />
        </div>
    );
}

// Box1 컴포넌트
const Box1 = () => {
    return (
        <div className="Box">
            <h2>Box1</h2>
            <Box2 />
        </div>
    );
};

// Box2 컴포넌트
const Box2 = () => {
    return (
        <div className="Box2">
            <h2>Box2</h2>
            <Box3 />
        </div>
    );
};

// Box3 컴포넌트
const Box3 = () => {
    return (
        <div className="Box3">
            <h2>Box3</h2>
            <Box4 />
        </div>
    );
};

// Box4 컴포넌트 (data 사용할 컴포넌트)
const Box4 = () => {
    return (
        <div className="Box4">
            <h2>Box4</h2>
        </div>
    );
};
