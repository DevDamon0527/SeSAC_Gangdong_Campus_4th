import React from 'react';
import './App4.css'; // CSS 파일을 가져옵니다.

function App4() {
    const title = 'Hello World'; // 제목 변수 선언

    return (
        <div className="container">
            <h1 className="title">{title}</h1>
            <div className="form">
                <label>아이디 :</label>
                <input type="text" />
                <br />
                <label>비밀번호 :</label>
                <input type="password" />
            </div>
        </div>
    );
}

export default App4;
