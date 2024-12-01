// 배열에서 반복문 사용하기!
// - 기본 for문
// - for of 문
// - forEach() 메서드

// 배열) for문 사용 이유
const fruits = ['사과', '배', '포도', '망고', '바나나'];
console.log(fruits.length); // 5 // 배열의 요소 개수 = 배열 크기(길이)
// console.log(fruits[0]);
// console.log(fruits[1]);
// console.log(fruits[2]);
// console.log(fruits[3]);
// console.log(fruits[4]); 이렇게 힘들잖아...

for (let f = 0; f < fruits.length; f++) {
    console.log(fruits[f]);
}

console.log('------------------');

// Ex)
const arr = [1, 2, 5, 6, 7];

// #1. 기본 for문
for (let a = 0; a < arr.length; a++) {
    console.log(arr[a]);
}
console.log('------------------');

// #2. for...of 반복문
// - ES6에 도입된 JS 반복문 중 하나.
// - 배열이나, 반복 가능한 객체의 요소들을 순차적으로 반복할 때 사용. (순서가 있는 구조 반복에 적합.)
// - 이 반복은 배열의 요소를 직접 참조하므로 인덱스를 사용할 필요가 x

// Ex)
const alphabets = ['a', 'b', 'c', 'd'];

for (let alpha of alphabets) {
    console.log('alpha >', alpha);
}
// - 배열 'alphabets'의 각 요소를 반복하면서 'alpha' 변수에 순서대로 할당하고, 각각 요소에 대해 반복문 블록 실행
// - alphabets: 배열, 문자열 등등.. 반복 가능한 객체.
// - alpha: 반복되는 각 항목을 의미. 각 항목에 대해 한 번씩 실행. (= 개발자 정의 변수)
// - 다만, 변수명이 반복하는 값을 잘 표현할 수 있도록 적절하게 설정하는 것이 좋다.
console.log('------------------');

// #3. forEach() 메서드
// - 배열의 각 요소에 대해 지정된 콜백 함수를 실행. (배열 메소드. 배열에서만 사용 가능.)
// - 일반적으로 배열을 순회하면서 각 요소에 대해 동일한 작업을 수행 할 때 사용
// - 각 요소에 대해 함수가 호출 될 때마다, 해당 요소가 함수의 인자로 전달된다.

// const alphabets = ['a', 'b', 'c', 'd'];

// alphabets.forEach(function (alpha) {
//     // alpha: currentValue를 의미. 반복하고 있는 현재 요소
// console.log("Element: ", alpha);
// });

// alphabets.forEach(function (alpha, idx) {
//     // alpha: currentValue를 의미. 반복하고 있는 현재 요소
//     // idx: currentValue의 인덱스 (위치)
// console.log(`Element: ${alpha}, Index: ${idx}`);
// });

alphabets.forEach(function (alpha, idx, arr) {
    // alpha: currentValue를 의미. 반복하고 있는 현재 요소
    // idx: currentValue의 인덱스 (위치)
    // arr: forEach를 호출한 배열
    console.log(`Element: ${alpha}, Index: ${idx}, Array: ${arr}`);
});

// ex) forEach 사용
num = [1, 3, 5, 9];
num.forEach(function (alpha, idx, arr) {
    arr[idx] = alpha * 2;
});
console.log(`Array: ${num}`);
console.log('---------------');

/////////////////////////////////////////////////////////////////////////
// map, filter, find 메서드
// - 조건에 따라 요소를 변형하거나 선택.
// - 불변성을 유지하면서 데이터를 처리할 수 있게 도와줌.

// #1. map()
// - 배열의 각 요소에 대해 지정된 함수를 호출(실행)하고, 그 결과로 새로운 배열을 생성
// - 기존 배열은 변하지 않음.

// 참고 (설명용)
// function은 콜백 함수를 정의하는 부분입니다
// 여기서 콜백 함수란, map() 메서드가 호출될 때 배열의 각 요소에 대해 실행되는 함수를 말합니다
// map() 메서드는 배열의 각 요소를 순회하면서 콜백 함수를 호출하고, 그 결과를 새로운 배열로 반환합니다.

// 구체적으로 콜백 함수는 map() 메서드에 인수로 전달되며,
// 각 요소를 처리하는 함수로서 배열의 각 요소를 순회할 때마다 호출됩니다.
// 이 콜백 함수는 배열의 각 요소를 인자로 받아서 원하는 작업을 수행하고 그 결과를 반환합니다.

// num은 콜백 함수의 매개변수입니다
// 이는 현재 처리 중인 배열의 요소를 나타냅니다
// 이 매개변수를 활용하여 각 요소에 대해 원하는 작업을 수행할 수 있습니다.

const numbers = [1, 2, 3, 4, 5];

const doubleNumbers = numbers.map(function (num) {
    return num * 2;
});
console.log(doubleNumbers); // [2, 4, 6, 8, 10]

// #2. filter()
// - 배열의 각 요소에 대해 지정된 함수를 호출(실행)하고, 그 결과가 'true'인 요소들로 이루어진 새로운 배열 생성
// - 기존 배열은 변하지 않음.

const pracNumbers = numbers.filter(function (num) {
    return num % 2 === 0;
});
console.log(pracNumbers); // [2, 4]

// #3. find()
// - 조건을 만족하는 첫 번째 요소 찾기.
// - 배열의 요소를 하나씩 검사하고, 첫 번째 조건을 만족하는 요소를 찾으면 그 즉시 반복 종료.
// - 조건에 만족 -> 해당 요소 반환
// - 조건에 불만족 -> undefined 반환

const pracNumbers2 = numbers.find(function (num) {
    return num % 2 === 0;
});
console.log(pracNumbers2); // 2

// ---- 참고)
// 익명함수로 정의
// Q) 익명함수 란?
// A) 이름이 없는 함수.
// - 보통 함수를 정의할 때 일반적으로 함수명을 지정하여 사용하는데 함수 이름을 생략하고 직접 함수를 작성한 것.
// - 함수를 변수에 할당하여 사용.

// + 옵션) 객체에서 반복문 사용하기!
// for ... in 반복문
// 객체의 "key"를 반복 할 수 있는 구문

const dog = {
    name: '태풍',
    gender: 'M',
    info: 'cute',
}; // (key, value)

for (let key in dog) {
    console.log(key, dog[key]); // 객체의 각 속성(key, value)에 대해 실행할 코드
    // key: key
    // value: dog[key]
}

// -- 참고)
// 변수 = key = 각 속성의 키를 저장하는 변수 (사용자 정의 변수)
// 객체 = dog = 속성을 반복할 객체
