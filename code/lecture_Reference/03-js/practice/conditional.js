// 실습 문제 1
let age = prompt('나이를 입력해주세요');
if (age >= 20) {
    console.log('성인');
} else if (age >= 17) {
    console.log('고등학생');
} else if (age >= 14) {
    console.log('중학생');
} else if (age >= 8) {
    console.log('초딩');
} else if (age >= 0) {
    console.log('유아');
} else {
    console.log('음수값이 들어왔습니다.');
}

// 실습 문제 2
let now = new Date().getHours();

console.log(now >= 12 ? '오후' : '오전');
