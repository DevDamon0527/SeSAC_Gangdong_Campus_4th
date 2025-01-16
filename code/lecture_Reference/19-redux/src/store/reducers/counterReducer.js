// ## 전통 redux 설정 방식

// #1. state 초기값 정의
const initialState = {
    number: 100, // 초기 number 값 설정.
};

// #2. 리듀서 작성 (상태, 액션)
const counterReducer = (state = initialState, action) => {
    // action 객체 : {type: 'XXX', payload: ? }
    switch (action.type) {
        case PLUS:
            return { ...state, count: state.count + 1 };
        case MINUS:
            return { ...state, count: state.count - 1 };
        default:
            return state; // 기본 상태 반환 (기본값)
    }
};

export default counterReducer; // 리듀서를 기본으로 내보내기
