// 실습 1번
// let arr = [];
// for (let i = 0; i < 100; i++) {
//     arr.push(i + 1);
// }

// /* 합 구하기 */
// // 1. for문
// let sum1 = 0;
// for (let i = 0; i < arr.length; i++) {
//     sum1 = sum1 + arr[i];
// }

// // 2. for of문
// let sum2 = 0;
// for (let num of arr) {
//     sum2 = sum2 + num;
// }

// // 3. forEach문
// let sum3 = 0;
// arr.forEach((el) => {
//     sum3 = sum3 + el;
// });
// 위의 forEach와 동일하게 동작합니다.
// arr.forEach((el) => (sum3 += el));

console.log(sum1, sum2, sum3); //5050

// 실습 2번
let fruits1 = [
    '사과',
    '딸기',
    '파인애플',
    '수박',
    '참외',
    '오렌지',
    '자두',
    '망고',
];
let fruits2 = ['수박', '사과', '참외', '오렌지', '파인애플', '망고'];

/* 1. for 문 이용 */
let same = [];
let diff = [];
for (let i = 0; i < fruits1.length; i++) {
    if (fruits2.includes(fruits1[i])) {
        same.push(fruits1[i]);
    } else {
        diff.push(fruits1[i]);
    }
}
console.log(same);
console.log(diff);

/* 2. filter 와 includes 이용 */
let same2 = fruits1.filter((fr) => fruits2.includes(fr));
let diff2 = fruits1.filter((fr) => !fruits2.includes(fr));

console.log(same2);
console.log(diff2);
