import { createContext } from 'react';

// #1. Context 생성
// - createContext를 호출하여 Context 객체 만들기.

// (참고)
// - Provider / Consumer 라는 두 가지 속성 가짐.
// - Provider : Context 값을 전달하는 컴포넌트
// - Consumer : Context 값을 가져오는 컴포넌트 // = useContext 훅!
const ThemeContext = createContext();

export default ThemeContext;

// # 순서
// ThemeContext -> ThemeProvider -> ThemeMiddle -> ThemedComponent
