import React from 'react';
import './styles/Box.css';

export default function UseToolkit() {
    return (
        <div>
            <h1>Redux Toolkit 사용!</h1>
            <h2>리듀서 추가!</h2>
            {/* <h2>number: {number}</h2> */}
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
    return (
        <div className="Box4">
            <h2>Box4: </h2>
            {/* <h2>isVisible 값은 "{isVisible ? '참' : '거짓'}" 이다.</h2> */}
        </div>
    );
};
