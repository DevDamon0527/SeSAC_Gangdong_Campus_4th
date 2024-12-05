// jQuery 란?
// - JS의 라이브러리로 DOM 조작, 이벤트 처리, 애니메이션, Ajax 요청을 쉽게 구현할 수 있도록 설계.
// - JS 코드의 간결성과 생산성을 높이기 위해 만들어짐.

// * 구문
// $(CSS 선택자).동작함수()

// - $(): HTML 요소를 선택하는 함수
// - 동작함수: 선택된 요소에 대해 원하는 동작 수행

console.log('div1 >>>> ', $('#div1')); // ce.fn.init {0: div#div1, length: 1} // jQuery 객체에 대한 정보.

// (참고)
// ce : jQuery 객체가 내부적으로 사용하는 이름.
// fn : jQuery의 프로토 타입 객체 -- 모든 jQuery 객체가 상속하는 메서드를 포함함.
// init - jQuery 객체가 초기화되는 과정에서 사용되는 함수.
// = 즉, ce.fn.init은 jQuery 객체를 생성하고 초기화하는 함수임.

// #1. 순수 자바스크립트
function submitJs() {
    // 요소 선택
    const div1 = document.getElementById('div1');

    // div 내용을 변경
    div1.innerText = '반갑습니다!';

    // div border style 추가
    div1.setAttribute('style', 'border: 2px solid red;');
}
// #2. jQuery
function submitJquery() {
    // 요소 선택
    const div1 = $('#div1');

    // div 내용을 변경
    div1.text('안녕히계세요~');

    // div border style 추가
    div1.css('border', '2px dotted blue');
}

const colorsJs = document.querySelectorAll('.color');
const colorsJquery = $('.color');

// 유사 배열 형태로 출력
console.log(colorsJs); // nodelist
console.log(colorsJquery); // jquery 객체

// js li 요소 클릭시 글씨 색상 빨간색
// #1. 순수 자바스크립트
// Error: 유사 객체에 이벤트리스너를 추가하려고 했기 때문! - 배열 자체 이벤트리스터 사용 불가.
// 배열의 각 요소에 대해 이벤트리스너를 추가해야 하므로 반복해야함~
// colorsJs.addEventListener('click', () => {
//     colorsJs.style.color = 'red';
// });

colorsJs.forEach((item) => {
    item.addEventListener('click', function () {
        // this.style = 'color: red; font-size: 20px';
        this.style.color = 'red';
        this.style.fontSize = '20px';
    });
});

// jquery li 요소 클릭시 배경 색상 하늘색
// #2. jQuery
colorsJquery.on('click', function () {
    // console.log($(this));
    $(this).css('background-color', 'skyblue');
});

/**
 * (참고)
 * JavaScript에서 on 메서드 사용 불가.
 * on은 jQuery에서 사용하는 전용 메서드
 */
