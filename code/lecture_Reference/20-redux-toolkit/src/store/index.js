// #2. 스토어 생성 및 리듀서 연결!

import { configureStore } from '@reduxjs/toolkit';
import counterReducer from './counterSlice'; // 리듀서 가져오기
import isVisibleReducer from './isVisibleSlice';

// # configureStore
// - store 생성
// - 여러 리듀서 결합 (reducer 옵션으로 전달)
//   ㄴ 객체 형태로 전달, 키는 상태 이름이 됨.
const store = configureStore({
    reducer: {
        counter: counterReducer, // "counter" 라는 상태를 counterReducer로 관리. // 변수명 마음대로
        isVisible: isVisibleReducer, //  "isVisible" 상태를 isVisibleReducer로 관리
    },
});

export default store;
