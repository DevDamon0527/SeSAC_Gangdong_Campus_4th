// 실습 1번
// const button = document.querySelector('button');
// const h2 = document.querySelector('h2');

// //  버튼을 "클릭"했을 때
// button.addEventListener('click', function () {
//     // red, green, blue 변수에 각각 0 ~ 255 범위의 랜덤한 숫자 생성
//     let r = Math.floor(Math.random() * 256);
//     let g = Math.floor(Math.random() * 256);
//     let b = Math.floor(Math.random() * 256);
//     const newColor = `rgb(${r}, ${g}, ${b})`; // rgb(red, green, blue) 형태로 문자열을 newColor 변수에 저장하기

//     document.body.style.backgroundColor = newColor; // 배경색 변경하기
//     h2.innerText = newColor; // newColor 변수에 저장한 rgb() 컬러 코드를 h2의 내용(content)으로 바꾸기
// });

// 실습 2번
const button = document.querySelector('button');
const h2 = document.querySelector('h2');

//  버튼을 "클릭"했을 때
button.addEventListener('click', function () {
    // red, green, blue 변수에 각각 0 ~ 255 범위의 랜덤한 숫자 생성
    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);
    const newColor = `rgb(${r}, ${g}, ${b})`; // rgb(red, green, blue) 형태로 문자열을 newColor 변수에 저장하기

    document.body.style.backgroundColor = newColor; // 배경색 변경하기
    h2.innerText = newColor; // newColor 변수에 저장한 rgb() 컬러 코드를 h2의 내용(content)으로 바꾸기
});

// 실습 3번
function cal() {
    let v1 = Number(document.getElementById('value1').value);
    let v2 = Number(document.getElementById('value2').value);
    let op = document.getElementById('operator').value;
    let result;

    if (op === '+') {
        result = v1 + v2;
    } else if (op === '-') {
        result = v1 - v2;
    } else if (op === '*') {
        result = v1 * v2;
    } else if (op === '/') {
        result = v1 / v2;
    } else {
        result = '오류 발생';
    }
    document.getElementById('result').value = result;
}

function resetInput() {
    document.getElementById('value1').value = '';
    document.getElementById('value2').value = '';
    document.getElementById('operator').value = '';
    document.getElementById('result').value = '';
}

// 실습 4번
function writeNote() {
    let name = document.getElementById('writer').value; // name input 값 가져오기
    let content = document.getElementById('content').value; // conent input 값 가져오기

    let table = document.getElementById('table'); // table 요소 선택
    let tr = document.createElement('tr'); // tr 생성 (td, td, td, td 넣기 위함)

    // 작성자 cell 만들기
    let tdWriter = document.createElement('td');
    tdWriter.innerText = name;

    // 내용 cell 만들기
    let tdContent = document.createElement('td');
    tdContent.innerText = content;

    // 작성일 cell 만들기
    let tdDate = document.createElement('td');
    let now = new Date();
    tdDate.innerText = `${now.getFullYear()}-${
        now.getMonth() + 1
    }-${now.getDate()} ${now.getHours()}:${now.getMinutes()}`;

    // tr에 위에서 만든 3개의 td 추가
    tr.append(tdWriter, tdContent, tdDate);

    // table에 tr 추가
    table.append(tr);

    // input 창 초기화
    document.getElementById('writer').value = '';
    document.getElementById('content').value = '';
}
