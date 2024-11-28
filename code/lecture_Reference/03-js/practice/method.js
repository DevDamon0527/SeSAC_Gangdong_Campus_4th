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
let arr = [];
for (let i = 0; i < 100; i++) {
    arr.push(i + 1);
}

/* 합 구하기 */
// 1. for문
let sum1 = 0;
for (let i = 0; i < arr.length; i++) {
    sum1 = sum1 + arr[i];
}

// 2. for of문
let sum2 = 0;
for (let num of arr) {
    sum2 = sum2 + num;
}

// 3. forEach문
let sum3 = 0;
arr.forEach((el) => {
    sum3 = sum3 + el;
});
// 위의 forEach와 동일하게 동작합니다.
// arr.forEach((el) => (sum3 += el));

console.log(sum1, sum2, sum3); //5050
