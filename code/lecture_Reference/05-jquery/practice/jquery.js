// 실습 1번
function changeImg(name) {
    // img의 src 속성을 변경해주는 함수
    // name: apple or banana or grape or peach
    $('img').attr('src', `./img/${name}.png`);
}

// 실습 2번
let colors = ['red', 'orange', 'yellow', 'green', 'blue', 'purple'];

function changeColor() {
    // 1번 방안
    // if($('div').hasClass('red'))
    //     $('div').switchClass('red', 'orange');
    // else if($('div').hasClass('orange'))
    //     $('div').switchClass('orange', 'yellow');
    // // 등등
    // else if($('div').hasClass('purple'))
    //     $('div').switchClass('purple', 'red');

    // 2번 방안
    let nowClass = $('div').attr('class'); // 현재 클래스 값 가져오기
    let i = colors.indexOf(nowClass); // 0 ~ 5

    // purple 일 때
    if (i == colors.length - 1) $('div').switchClass(nowClass, colors[0]);
    else $('div').switchClass(nowClass, colors[i + 1]);
}
