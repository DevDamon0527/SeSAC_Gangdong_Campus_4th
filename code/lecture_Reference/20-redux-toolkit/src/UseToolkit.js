import React from 'react';
import './styles/Box.css';
import { useDispatch, useSelector } from 'react-redux';
import { amount, minus, plus } from './store/counterSlice';
import { changeVisibility } from './store/isVisibleSlice';

export default function UseToolkit() {
    // #4. 상태 가져와서 사용
    const count = useSelector((state) => state.counter.count);
    return (
        <div>
            <h1>Redux Toolkit 사용!</h1>
            <h2>리듀서 추가!</h2>
            <h2>number: {count}</h2>
            <Box1 />
        </div>
    );
}
const Box1 = () => {
    return (
        <div className="Box">
            <h2>Box1 </h2>
            <Box2 />
        </div>
    );
};

const Box2 = () => {
    return (
        <div className="Box2">
            <h2>Box2</h2>
            <Box3 />
        </div>
    );
};

const Box3 = () => {
    return (
        <div className="Box3">
            <h2>Box3 </h2>
            <Box4 />
        </div>
    );
};

const Box4 = () => {
    const count = useSelector((state) => state.counter.count);
    const isVisible = useSelector((state) => state.isVisible);
    // console.log("isVisible >>>>> ", isVisible);

    // #5. 액션 함수 실행!
    const dispatch = useDispatch();
    return (
        <div className="Box4">
            <h2>Box4: {count} </h2>
            <button onClick={() => dispatch(plus())}>PLUS</button>
            <button onClick={() => dispatch(minus())}>MINUS</button>
            <button onClick={() => dispatch(amount())}>AMOUNT</button>
            <h2>isVisible 값은 "{isVisible ? '참' : '거짓'}" 이다.</h2>

            {/* 퀴즈. CHANGE 버튼을 클릭하면 '참', '거짓' 글자가 토글 */}
            {/* <button onClick={() => dispatch({ type: 'CHANGE' })}>CHANGE</button> */}
            <button onClick={() => dispatch(changeVisibility())}>CHANGE</button>
        </div>
    );
};
