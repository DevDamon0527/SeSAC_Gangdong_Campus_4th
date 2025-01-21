import React from 'react';
import Parents from './components/Parents';
import First from './components/First';
function App() {
    return (
        <div className="App">
            <Parents></Parents>
            <First title="오늘 배울 내용은?">
                <p>TS with React</p>
            </First>
        </div>
    );
}

export default App;
