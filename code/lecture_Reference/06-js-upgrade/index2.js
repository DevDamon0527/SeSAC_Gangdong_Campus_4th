// spread (...)연산자
// - 배열이나 객체를 개별 요소로 펼치거나, 새로운 배열이나 객체를 복사하거나 병합 하는데 사용하는 ES6 기능.
// - 더 간결하고 유연하게 데이터 처리 가능.

// 배열에서의 스프레드 연산자
// #1. 배열 복사
const arr = ['a', 'b', 'c'];
const copyArr = [...arr]; // 복사
console.log(copyArr); // ['a', 'b', 'c']
console.log(arr === copyArr); // false -> Why? 복사본 이므로 다른 참조 : pass by value..?

// #2. 배열 병합
const a = [1, 2, 3];
const b = [4, 5];

const spread = [...a, ...b];
console.log(spread); // 1 2 3 4 5

// #3. 펼치기.
// - 바로 분해하여 배열로 만듬.
const c = [...'HELLO'];
console.log(c); // ['H', 'E', 'L', 'L', 'O']

// 기존 방식
// - .splie() - (문자열 나누기)
// - 문자열을 나누는 메소드, 구분자를 지정할 수 있음.
// const d = 'HELLO'.split('');
// console.log(d);

/////////////////////////////////////////////////
// 객체에서의 스프레드 연산자
// #1. 객체 복사
const obj = { name: 'IU', gender: 'women' };
const copyObj = { ...obj };

console.log(copyObj); // {name: 'IU', gender: 'women'}
console.log(copyObj === obj); // false

// #2. 객체 병합
const burger = {
    base: 'meat patty',
    company: '버거킹',
};

const whopper = {
    ...burger, // 병합
    signature: '와퍼',
};
// console.log(burger);
// console.log(whopper);

/////////////////////////////////////////////////
// rest 파라미터
// - 함수가 여러 개의 인자를 받을 때, 나머지 인자들을 배열로 모아주는 역할.
// - "마지막 인자"로만 사용.
// - 함수에서 여러 rest 파라미터 사용 불가. 한 번만 등장 가능!
// 함수에서 사용시
const values = [10, 20, 30, 40, 50, 60];
function get(a, b, c, ...rest) {
    // 순서대로 읽고 나머지는 rest 넣어줘
    console.log(a, b, c);
    console.log('rest >>>> ', rest); //  [40, 50, 60]
}
get(...values);

//------------
const icecream = {
    company: 'lotte',
    flavor: 'choco',
    price: 1000,
};
const { flavor, ...abc } = icecream;
// console.log(flavor);
// console.log(abc); // 나머지

// --- 배열
const number = [1, 2, 3, 4, 5, 6, 7, 8];
const [one1, two1, ...rest2] = number;
console.log(one1, two1);
console.log(rest2);

///////////////////////////////////////////////////
// spread 연산자 vs rest 연산자

// Spread - 함수 호출 시
function Details(name, age) {
    console.log(`Name: ${name}, Age: ${age}`);
}

const details = ['John', 30];

// Spread 문법으로 배열의 개별 요소를 인자로 펼쳐서 전달
Details(...details); // Name: John, Age: 30

// Rest - 함수 정의 시
function Numbers(...numbers) {
    console.log(numbers);
}

Numbers(1, 2, 3, 4, 5); // [1, 2, 3, 4, 5]
