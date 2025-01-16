import React from 'react';
// import '../styles/Box.css';
import { useDispatch, useSelector } from 'react-redux';
import { minus, plus } from '../store/actions/counterAcitons';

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
    // #7. useSelector hook 사용하여 Redux 스토어에서 상태 읽어오기.
    const count1 = useSelector((state) => state); // {counter : {number : 100}}
    // const count = useSelector((state) => state.counter.count); // {number : 100}
    const count = useSelector((state) => state.count);

    console.log('number1 >>> ', count1);
    console.log('number2 >>> ', count);

    return (
        <div>
            <h1>UseRedux</h1>
            <h2>Redux 사용!</h2>
            <h2>count : {count}</h2>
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
    // #7. useSelector hook
    const count = useSelector((state) => state.count);

    // #8. useDispatch hook 사용하여 액션을 디스패치하는 함수 가져오기
    //     ㄴ 이 함수를 이용하여 상태 업데이트!
    const dispatch = useDispatch(); // 액션 디스패치
    return (
        <div className="Box4">
            <h2>Box4</h2>
            <h2>count : {count}</h2>
            {/* <button onClick={() => dispatch({ type: 'counter/PLUS' })}>
                PLUS
            </button>
            <button onClick={() => dispatch({ type: 'counter/MINUS' })}>
                MINUS
            </button> */}
            <button onClick={() => dispatch(plus())}>PLUS</button>
            <button onClick={() => dispatch(minus())}>MINUS</button>
            {/* 함수를 ()호출하여 액션 객체를 반환하고, 그 객체를 dispatch에 전달해야함. */}
            {/* 그래야 dispatch()가 반환된 액션 객체를 리듀서로 전달함. */}
        </div>
    );
};
