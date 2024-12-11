// 1번 정답.
const userInfo = {
    name: 'Lee',
    age: 25,
    job: 'Developer',
    city: 'Seoul',
};

const { name, age, ...restInfo } = userInfo;

console.log(name); // 'Lee'
console.log(age); // 25
console.log(restInfo); // { job: 'Developer', city: 'Seoul' }

// 2번 정답
const evenNumbers = [2, 4, 6];
const oddNumbers = [1, 3, 5];
const combinedNumbers = [...evenNumbers, ...oddNumbers];
const [first, second, ...remaining] = combinedNumbers;

console.log(first); // 2
console.log(second); // 4
console.log(remaining); // [6, 1, 3, 5]
