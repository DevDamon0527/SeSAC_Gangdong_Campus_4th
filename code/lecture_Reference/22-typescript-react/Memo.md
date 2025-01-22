1. 리액프 프로젝트 생성 (+ TS)

    # npx create-react-app my-app --template typescript

2. 기존 프로젝트에 TS 추가

    # npm install typescript @types/react @types/react-dom @types/node

3. tsconfig.json 파일 생성

    # npx tsc --init

4. 확장자명 .js -> .tsx

# 파일 작성 순서

first -> Parents & Student -> types/ - TodoItem - TodoList

# react - TS 템플릿 적용

1. 프로젝트 생성 -> 평소대로 만들고 -> 중간에 멈추면서 tsconfig가 안생김 -> tsconfig 생성 -> "jsx": "react-jsx" 추가

2. 원래있던 프로젝트 변형
   npm i 설치 -> 확장자명 .tsx -> tsconfig.json에  
    "jsx": "react-jsx" 추가

index.tsx에 as HTMLElement 추가!

1.

- TypeScript에서는 기본적으로 JSX를 지원하지 않으며, 이를 사용하려면 tsconfig.json에서 올바른 설정이 필요해.ㅁ

"jsx": "react-jsx" → JSX 구문을 React 17+ 환경에서 사용 가능하도록 설정 (React 18 사용 시 필요)

2.  document.getElementById('root')가 null일 수도 있기 때문에 as HTMLElement를 사용하여 명시적 타입 캐스팅을 적용.
    TypeScript에서는 null을 허용하지 않기 때문에 안전한 코드 작성을 위해 이런 처리가 필요해.
