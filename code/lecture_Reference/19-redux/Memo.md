## 코딩 순서

# 1. Base.js

# 2. NoRedux.js

# 3. UseRedux.js

- store/ counterReducer.js / counterActions.js / index.js
- src/index.js --> Provider
- UseRedux.js --> useSelector, useDispatch

# 4. UseRedux2.js

- isVisibleReducer.js / isVisibleActions.js / reducers/index.js / store/index.js

## 3. 리듀서와 액션을 통합하는 장점

간결함

한 파일에 액션 타입, 액션 생성 함수, 리듀서를 모두 포함하므로 코드가 간결하고 읽기 쉽습니다.
작은 프로젝트에 적합

파일 수를 줄이고, 간단한 상태 관리에는 충분히 효과적입니다.
기능 중심 구조

기능별로 파일을 관리하므로 상태와 액션을 이해하기 쉽습니다.

## 4. 리듀서와 액션을 분리해야 하는 경우

하지만, 프로젝트가 커지면 액션과 리듀서를 분리하는 것이 더 유리할 수 있습니다. 이유는 다음과 같습니다:

코드가 길어짐

리듀서가 커지고 액션도 많아지면, 한 파일에 모든 것을 담는 것이 번잡해질 수 있습니다.
액션 재사용 어려움

액션을 다른 리듀서에서도 사용할 필요가 있다면 분리된 구조가 더 적합합니다.
협업 시 역할 분담

팀원이 액션과 리듀서를 각각 작업해야 한다면, 파일을 분리하는 것이 관리하기 쉽습니다.

## npm 설치

npm i redux react-redux @reduxjs/toolkit

## Redux 확장프로그램

npm i redux-devtools-extension
