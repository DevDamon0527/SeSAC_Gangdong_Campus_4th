console.log(document); // js
console.log($(document)); // jquery

/**
 * * jQuery 이벤트 메소드 기본 구조
 *
 * $(선택자).이벤트메소드(핸들러);
 *
 * 선택자 : 이벤트 바인딩(연결)할 대상 요소 선택
 * 이벤트메소드 : 실행될 이벤트 종류를 지정
 * 핸들러 : 이벤트가 발생했을 때 실행될 함수
 *
 * - 이벤트를 지정된 선택자에 직접 바인딩.
 * - 간편하고 직관적.
 *
 * *단점
 * - 동적 요소에 대한 이벤트 바인딩이 불가능!
 * - ex) 페이지 로드 후, 동적으로 버튼이 추가 되었을 때,
 *       추가 된 버튼에는 이벤트가 안먹힘.
 */

/**
 * * .on() 메소드 기본 구조
 *
 * $(선택자).on(이벤트, 자식선택자, 핸들러)
 *
 * 이벤트 : 이벤트 종류
 * 자식선택자(옵션) : 이벤트를 위임할 자식 요소  --> 동적으로 생성된 요소에 적용.
 * 핸들러 :     "
 *
 * - 하나의 메소드로 모든 이벤트를 처리할 수 있다.
 * - 더 강력한 이벤트 바인딩 메소드.
 * - 동적으로 생성된 요소에도 이벤트 바인딩을 할 수 있음.
 */

// #1. Load Event
// in js
document.addEventListener('DOMContentLoaded', function () {
    console.log('문서의 dom 트리가 완성되면 실행되는 이벤트~');
});

// in jquery
$(document).ready(function () {
    console.log('ready - 문서 dom 트리가 완성되면 실행되는 이벤트~');
});

$(function () {
    console.log('안녕?');
});
//(참고)
// $(document).ready()
// - jQuery에서 제공하는 문서 준비 이벤트
// - 브라우저가 DOM 트리를 모두 생성한 후에 실행.
// - 즉, DOM이 준비되었을 때 JS 코드가 실행되도록 보장.

// $(function() {...})
// - $(document).ready()의 단축 표현.

// #2. Mouse Event
// click in jquery
//  - 기본 버전
$('.p-msg').click(function () {
    $('.p-msg').css('color', 'red');
});

$('.num').click(function () {
    //   $('.num').css('color', 'blue');
    $(this).css('color', 'blue');
    // $(this): 자기 자신 = 이벤트가 적용된 요소
});

// (참고)
// * this 키워드
// - 이벤트가 발생한 DOM 요소를 가르킴.
// - jQuery 메소드를 사용하려면 $(this)로 변환해야 함.

// - .on 버전
// $('.num').on('click', function () {
//   $(this).css('color', 'blue');
// });

// click in js
const nums = document.querySelectorAll('.num');
// console.log('nums', nums);
for (let num of nums) {
    //   console.log('num', num);
    num.addEventListener('click', function () {
        console.log(this); // 자기 자신 = 현재 클릭된 요소
        this.style.color = 'blue';
    });
    // (참고) + event.target 버전.
}

// mouseover(): 요소에 마우스를 올렸을 때
// - 기본 버전
// $('.numbers').mouseover(function () {
//     $(this).css('background-color', 'skyblue');
//     $(this).append('<div>handler for .on() called!!</div>');
// });

// - .on 버전
// $('.numbers').on('mouseover', function () {
//     $(this).css('background-color', 'skyblue');
//     $(this).append('<div>handler for .on() called!!</div>');
// });

// hover(): 마우스 올리고/땠을 때
// mouseover + mouseout 합친 형태
$('.div-hover')
    .hover
    // function () {
    //     $(this).addClass('hover');
    // }
    // function () {
    //     $(this).removeClass('hover');
    // }
    ();

$('.div-hover').hover(function () {
    $(this).toggleClass('hover');
});

// scroll()
// 윈도우 창을 스크롤할 때
// in jquery
// $(window).scroll(function () {
//   console.log('scrolling!!!');
// });

$(window).on('scroll', function () {
    console.log('scrolling!!!');
});

// in js
// window.addEventListener('scroll', function () {
//   console.log('scrolling with js!!!');
// });

// 3. Key Event
$('.input-key').on('keydown', function (e) {
    // e: 이벤트 객체
    // - 이벤트 관련 정보를 담고 있는 객체.
    console.log(e);
    console.log(e.code); // 눌려진 키의 고유 코드
    console.log(e.key); // input에 입력된 값

    // if (e.code === 'ArrowUp') {
    //     console.log('⬆');
    // } else if (e.code === 'ArrowDown') {
    //     console.log('⬇');
    // } else {
    //     console.log('others');
    // }
});

// 4. Form Event
$('#todo-form').on('submit', function (e) {
    //   console.log(e); // 이벤트 객체
    e.preventDefault(); // 이벤트의 기본동작을 막는 메서드
    // 지금 발생한 이벤트가 "submit"이기 때문에 submit 이벤트의 기본 동작인 "새로고침"을 막음

    // 퀴즈
    // 1. name 속성값이 todo인 요소를 선택하고 해당 요소의 value를 todo 변수에 저장 .
    const element = $("[name='todo']");
    const todo = element.val();
    console.log(todo, typeof todo);
    // val()
    // 2. todos 클래스를 갖는 요소를 선택
    //    -> li 요소에 todo 변수의 값을 텍스트로 갖게 한 후 todos 클래스 요소에 추가
    // append()
    $('.todos').append(`<li>${todo}</li>`);
    // 3. name 속성값이 todo인 요소의 value 초기화
    // val()
    element.val('');
    //   $('[name="todo"]').val('');
});

// e.preventDefault() 또 다른 예제
$('a#inactive').on('click', function (e) {
    e.preventDefault(); // a 태그의 기본 동작 막음
    // a 태그의 클릭이벤트에대해서 기본 동작은
    // href 에 연결되어 있는 링크로의 이동
    $('#text').append('이 링크는 동작하지 않음!');
});

// this
// 실행된 함수가 속해 있던 객체를 참조
// - 뭔가를 클릭할 때 불러오는 함수 (콜백함수)에서 this는 그 "뭔가"를 의미
const btns = document.querySelectorAll('.btn');
const spans = document.querySelectorAll('.span');

function setBgColor() {
    this.style.backgroundColor = 'royalblue';
}

function setBgColor2(elem, color) {
    elem.style.backgroundColor = color;
}

for (let btn of btns) {
    // 1. 익명 함수로 이벤트 핸들러 정의
    btn.addEventListener('click', function () {
        console.log(this); // 클릭된 버튼을 말함.
        this.style.backgroundColor = 'royalblue';
    });
    // 2. 함수 참조를 통한 이벤트 핸들러 정의
    // - setBgColor 함수가 호출될 때, 이벤트가 발생한 DOm 요소가 'this'
    btn.addEventListener('click', setBgColor);

    // 3. 익명 함수에서 또 다른 함수 호출
    btn.addEventListener('click', function () {
        setBgColor2(this, 'purple');
    });
}

for (let span of spans) {
    //   span.addEventListener('click', function () {
    //     console.log(this);
    //     this.style.backgroundColor = 'royalblue';
    //   });
    //   span.addEventListener('click', setBgColor);
    span.addEventListener('click', function () {
        setBgColor2(this, 'yellow');
    });
}
