let colors = ['red', 'orange', 'yellow', 'green', 'blue', 'purple'];
// switchClass(제거할 클래스, 추가할 클래스);
// - jQuery 메소드가 아님.
// - jQuery UI 라이브러리 필요.
// - 애니메이션 효과

// function changeColor() {
//     // 1번 방안
//     // if($('div').hasClass('red'))
//     //     $('div').switchClass('red', 'orange');
//     // else if($('div').hasClass('orange'))
//     //     $('div').switchClass('orange', 'yellow');
//     // // 등등
//     // else if($('div').hasClass('purple'))
//     //     $('div').switchClass('purple', 'red');

//     // 2번 방안
//     let nowClass = $('div').attr('class'); // 현재 클래스 값 가져오기
//     let i = colors.indexOf(nowClass); // 0 ~ 5

//     // purple 일 때
//     if (i == colors.length - 1) $('div').switchClass(nowClass, colors[0]);
//     else $('div').switchClass(nowClass, colors[i + 1]);
// }

// removeClass & addClass
function changeColor() {
    let currentClass = $('div').attr('class'); // 현재 클래스 가져오기
    let currentIndex = colors.indexOf(currentClass); // 현재 클래스 인덱스 찾기
    console.log(colors);

    console.log(currentClass);

    console.log(currentIndex);

    // #1. 다음 색상 전환
    // 다음 색상으로 전환 (순환 처리)
    // let nextClass =
    //     currentIndex === colors.length - 1
    //         ? colors[0]
    //         : colors[currentIndex + 1];

    // #2. random
    let randomIndex = Math.floor(Math.random() * colors.length);
    let nextClass = colors[randomIndex];
    // 클래스 교체
    $('div').removeClass(currentClass).addClass(nextClass);
}
