import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import store from './store';
import { Provider } from 'react-redux';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
    // #3. Provider로 Store 연결
    // - React와 Redux 연결 : 모든 컴포넌트가 Redux 스토어에 접근할 수 있게 됨.
    <Provider store={store}>
        <App />
    </Provider>
);
