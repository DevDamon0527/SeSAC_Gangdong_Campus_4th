// 실습 문제 1
// 1. 10000까지의 수 중에서 13의 배수면서 홀수인 숫자 찾기
for (let i = 1; i <= 10000; i++) {
    if (i % 13 === 0 && i % 2 === 1) {
        console.log(i);
    }
}

// 2. prompt로 입력받는 수까지의 13의 배수면서 홀수인 숫자 찾기
let input = prompt('숫자를 입력해주세요.');
input = Number(input);
for (let i = 1; i <= input; i++) {
    if (i % 13 === 0 && i % 2 === 1) {
        console.log(i);
    }
}

// 실습 문제 2

for (i = 2; i < 10; i++) {
    console.log(`----${i}단----`);
    for (j = 1; j < 10; j++) {
        console.log(`${i} x ${j} = ${i * j}`);
    }
}

// 실습 문제 3
/* 0 ~ 100 까지의 수 중 2 또는 5의 배수 총 합 */
let number = 1;
let sum = 0;
while (number <= 100) {
    if (number % 2 == 0 || number % 5 == 0) sum += number;
    number++;
}
console.log(sum);
