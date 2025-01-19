1. TypeScript 설치 (전역 설치를 희망한다면 –g 옵션)

    # npm install typescript (Mac : sudo npm install typescript)

    # npm i **-g** typeSciprt

    - 전역으로 설치하면 tsc 명령어로 가능.

2. 설치가 잘 되었는지 version 확인

    # npx tsc -v

3. tsconfig 파일 생성 (기본 tsconfig.json 파일을 생성)

    # npx tsc --init

    TypeScript의 설정 파일

    - 여러 파일을 컴파일 하려면
      이 파일은 TypeScript 컴파일러의 동작 방식을 설정

4. ts 파일을 만들고 js로 변환하고 싶을 때

    # npx tsc 파일이름.ts

    실제 사용은 변환된 js 파일을 사용하면 됩니다. **(node 파일이름.js)**

5. ts 파일을 일일이 변환한 후에, js 파일을 실행하는게 귀찮아요!
   ts-node 모듈 설치
   **npm install ts-node**

    # npm i -g ts-node

    package.json 에 ts-node 모듈이 잘 설치되어있는지 확인하기

    실행은
    **npx ts-node 파일이름.ts**

    - 전역 설치)

    # ts-node 파일명.ts

6. 매번 ts-node 치는거 귀찮아요!
   nodemon?

    - node.js 애플리케이션 실행할 때 코드 변경을 자동으로 감지하고, 자동으로 재시작해주는 도구.

    - nodemon 패키지 설치

    # npm i -g nodemon

    - 실행

    # nodemon --ext ts --exec ts-node 파일명.ts

    --ext ts : .ts 확장자 변경을 감시.
    --exec ts-node : 파일 변경 시 ts-node를 사용하여 다시 실행
