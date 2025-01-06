import React from 'react';

function App2() {
    const result = 3 + 5 === 8 ? '정답입니다!' : '오답입니다!';

    return (
        <div>
            <h2>{result}</h2>
        </div>
    );
}

export default App2;
