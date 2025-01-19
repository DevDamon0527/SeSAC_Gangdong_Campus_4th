'use strict';
console.log('안녕');
const msg = '타입 스크립트를 배워보자!';
const num = 100;
console.log('msg >>>> ', msg);
console.log('num >>>> ', num);
// *(참고)
// node index.ts 해보기 ( TS에서 거절 당함 )
// 1. npx tsx [ts파일명].ts : ts -> js 변환  => .js가 복제됨!
// 2. node [js파일명] : js로 변환된 파일 실행
// *(참고)
/**
 * TS는 기본적으로 ES5 버전으로 변환됨.
 * - 오래된 브라우저 호환성을 위해 var 키워드 사용!
 */

function jsPrint(a, b) {
    console.log(a);
    console.log(b);
}
// jsPrint(1, 2, 3);
// jsPrint(1, 2);
jsPrint(1);
