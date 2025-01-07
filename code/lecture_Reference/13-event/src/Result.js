import React from 'react';
import apple from './assets/apple.png';
import banana from './assets/banana.png';
import peach from './assets/peach.png';

// import 방식으로 가져옴.
const images = {
    apple,
    banana,
    peach,
};

export default function Result({ data }) {
    const { fruit, background, color, content } = data;
    return (
        <>
            {/* 이미지 동적 처리 */}
            <img src={images[fruit]} alt={fruit} width={100} height={100} />
            {/* text */}
            <div style={{ backgroundColor: background, color: color }}>
                {content}
            </div>
        </>
    );
}
