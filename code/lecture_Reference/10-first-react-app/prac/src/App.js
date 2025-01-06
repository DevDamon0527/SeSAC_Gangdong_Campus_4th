import React from 'react';
import App2 from './App2';
import App3 from './App3';
import App4 from './App4';

function App() {
    const name = '로이'; // 반려동물 이름
    const animal = '강아지'; // 반려동물 종류

    return (
        <div>
            <h2>
                제 반려 동물의 이름은 <strong>{name}</strong>입니다.
            </h2>
            <h2>
                <strong>{name}</strong>는 {animal}입니다.
            </h2>
            <App2></App2>
            <App3></App3>
            <App4></App4>
        </div>
    );
}

export default App;
