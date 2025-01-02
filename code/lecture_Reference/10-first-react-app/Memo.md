CRA는 React 18 버전을 기준으로 만들어져 있습니다.

며칠 전 리액트 19 정식 릴리즈로 인해 현재 create-react-app이 제대로 작동하지 않습니다.

React 19는 2024년 12월 5일에 정식으로 릴리스.
현재로선 React나 CRA에서 이 문제에 대한 공식 수정 사항이 없습니다.

<현재로서는 이게 최선>
npx create-react-app my-app
cd my-app
npm install react@18 react-dom@18
npm i web-vitals
npm start
