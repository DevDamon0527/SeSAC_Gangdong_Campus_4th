// 간단한 비동기 코드 예시
// setTimeout을 사용해 비동기적으로 코드를 실행
// 1, 3, 2 순으로 콘솔에서 확인할 수 있음
// 그런데 만약 setTimeout이 서버에서 데이터를 받아오는 시간이라면?
// 이를 컨트롤 할 필요가 있음
console.log('hi 1');

setTimeout(() => {
    console.log('hi 2');
}, 1000);

console.log('hi 3');

// 추가) 1000뒤에 인자를 넘겨주면 setTimeout 의 함수에 인자로 넘겨줄 수 있음
// 1000밀리초(1초) 후에 'hello layla'를 출력
setTimeout(
    () => {
        console.log('hello' + name);
    },
    1000,
    'layla'
);

// -------------------------------

// 콜백 함수를 사용하여 비동기 코드 실행 순서를 관리하는 예시
// 동기적으로 실행할 부분을 콜백 함수 내부에 작성하면 됨
console.log('hi 1');

setTimeout(() => {
    console.log('hi 2');
    console.log('hi 3');
}, 1000);

// -------------------------------

// 사용자로부터 아이디 입력을 받고, 비동기적으로 서버 통신을 흉내내는 로그인 로직 예시
let id = prompt('아이디를 입력하세요');
let userId = '';
console.log('로그인 시도');

// 서버 통신 부분
setTimeout(function cb1() {
    userId = 'layla1';
    console.log('아이디 정보 획득 완료!');
}, 2000);

// 데이터 검사
if (id === userId) {
    console.log('로그인 성공');
} else {
    console.log('로그인 실패');
}

// 계속 로그인 실패가 나옴
// 왜일까?
// setTimeout이 종료되기 전 입력받은 id값과 layla1을 비교하기 때문
// 아직 userId는 서버에서 받아오지 못했기 때문에 값이 없음
// 그렇기 때문에 입력받은 값과 ''는 달라
// 항상 조건이 false가 되어 else절의 코드를 실행함

// -------------------------------

// setTimeout 내부로 코드 이동해 정상 작동
let id2 = prompt('아이디를 입력하세요');
let userId2 = '';
console.log('로그인 시도');
setTimeout(function cb1() {
    userId2 = 'layla1';
    console.log('아이디 정보 획득 완료!');

    if (id2 === userId2) {
        console.log('로그인 성공');
    } else {
        console.log('로그인 실패');
    }
}, 2000);

// -------------------------------

// 콜백지옥 예시 코드
setTimeout(() => {
    let teacherList = '';
    let name = 'layla'; // 임의로 서버에서 받아온 name
    if (!name) {
        console.log('강사 이름을 찾을 수 없습니다!');
    } else {
        teacherList += name;
        console.log(teacherList);
    }
    setTimeout(() => {
        name = 'yuki'; // 임의로 서버에서 받아온 name
        if (!name) {
            console.log('강사 이름을 찾을 수 없습니다!');
        } else {
            teacherList += ', ' + name;
            console.log(teacherList);
        }
        setTimeout(() => {
            name = 'lily'; // 임의로 서버에서 받아온 name
            if (!name) {
                console.log('강사 이름을 찾을 수 없습니다!');
            } else {
                teacherList += ', ' + name;
                console.log(teacherList);
            }
        }, 1000);
    }, 1000);
}, 1000);

// -------------------------------

// Promise
// Promise를 사용해 비동기 처리를 구현하는 예시
// 서버에서 사용자 ID를 비동기적으로 가져오고, 성공 여부에 따라 다른 처리를 수행함

// 값 바꿔서 성공, 실패 시 어떻게 되는지 확인
const id3 = 'layla1'; // 성공
// const id3 = 'layla' // 실패
const promise = new Promise((resolve, reject) => {
    console.log('Promise 시작');
    setTimeout(() => {
        userId = 'layla1';
        if (userId === id3) {
            resolve(userId);
        } else {
            reject(new Error('서버의 기능이 정상적으로 작동하지 않았습니다.'));
        }
    }, 2000);
});

// then은 해당 promise가 실행된 이후 동기적으로 실행됨
// catch는 해당 promise가 실행되다가 실패하면 실행됨
// finally는 모든 promise가 실행된 이후 무조건 실행됨 -> 필수 아님
promise
    .then((value) => {
        console.log(`userID는 ${value} 입니다.`);
    })
    .catch((error) => {
        console.log(error);
    })
    .finally(() => {
        console.log('Promise 종료');
    });

// -------------------------------

const id4 = 'layla1'; // 성공
// const id4 = 'layla11'; // 실패

const promiseFunc = () => {
    return new Promise((resolve, reject) => {
        console.log('Promise 시작');
        setTimeout(() => {
            const userId = 'layla1'; // userId 변수를 선언하고 할당
            if (userId === id4) {
                resolve(userId);
            } else {
                reject(
                    new Error('서버의 기능이 정상적으로 작동하지 않았습니다.')
                );
            }
        }, 2000);
    });
};

const fetchData = async () => {
    try {
        const value = await promiseFunc();
        console.log(`userID는 ${value} 입니다.`);
    } catch (error) {
        console.log(error);
    } finally {
        console.log('Promise 종료');
    }
};

fetchData();

// -------------------------------

// 콜백 지옥 개선
const findTeacher = (name) => {
    return (prevName) => {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (!name) {
                    reject(console.log('강사 이름을 찾을 수 없습니다!'));
                } else {
                    const newName = prevName ? `${prevName}, ${name}` : name;
                    console.log(newName);
                    resolve(newName);
                }
            }, 1000);
        });
    };
};

findTeacher('layla')()
    .then(findTeacher('yuki'))
    .then(findTeacher('lily'))
    .catch(console.error);

// -------------------------------
// Fetch 사용
// -------------------------------

// json이란
// JSON은 데이터를 전송하기 위한 경량의 데이터 포맷
// 여러 언어에서 쉽게 사용할 수 있어 서버와의 통신에서는 json으로 통신함
// {
//   "name": "장화",
//   "age": 13,
//   "isEmployed": true,
//   "position": "이사",
//   "address": {
//     "gu": "마포구",
//     "city": "서울시"
//   },
// }

const jsonString =
    '{"name":"장화","age":13,"isEmployed":true,"position": "이사", "address":{"gu":"마포구","city":"서울시"}}';

// json -> js 객체로 파싱하기
const obj = JSON.parse(jsonString);

console.log(obj);

// js 객체 -> json으로 파싱하기
const jsonString2 = JSON.stringify(obj);

console.log(jsonString2);

// -------------------------------
// open API 사용해보기
// -------------------------------

// response 객체 확인
// status: HTTP 응답 상태 코드(예: 200, 404, 500 등)
// statusText: HTTP 상태 메시지 문자열(예: "OK", "Not Found")
// ok: 요청이 성공적으로 수행되었는지를 나타내는 Boolean 값
//     상태 코드가 200-299 사이일 경우 true
// headers: 응답 헤더를 나타내는 Headers 객체
// url: 응답이 반환된 URL 문자열
// body: 응답 본문을 스트림으로 읽을 수 있는 ReadableStream 객체
//       이 스트림은 데이터가 완전히 읽힐 때까지 사용할 수 있음
//       데이터를 읽기 위해서는 .json(), .text(), .blob() 등의 메서드를 사용해야 함
// ReadableStream : fetch API로부터 받은 Response 객체 내에 포함된 속성 중 하나
//                  응답 본문을 스트리밍할 수 있는 ReadableStream 객체를 나타냄
//                  네트워크 응답의 본문 데이터를 점진적으로 읽을 수 있는 인터페이스를 제공
//                  하지만 일반적인 JSON 데이터 처리나 텍스트 데이터 처리에는 .json()이나 .text() 메서드를 사용하는 것이 더 간단하고 직관적임

// response.status MDN
// 영어 원문 : https://developer.mozilla.org/en-US/docs/Web/HTTP/Status
// 한국어 : https://developer.mozilla.org/ko/docs/Web/HTTP/Status

// 고양이 사진 가져오기
fetch('https://api.thecatapi.com/v1/images/search')
    .then((res) => res.json())
    .then((data) => {
        const img = document.createElement('img');
        img.alt = `${data[0].id}-cat`;
        img.src = data[0].url;
        img.setAttribute('width', 500);

        document.querySelector('#cat').prepend(img);
    });

// -------------------------------

// OMDB API를 사용해 영화 데이터를 비동기적으로 불러오고, 웹 페이지에 표시하는 예시

async function getMovieData() {
    let word = 'love';
    const h3 = document.querySelector('h3');
    h3.innerText = `영화 키워드 ${word}`;

    // fetch로 데이터 불러오기
    const response = await fetch(
        `https://www.omdbapi.com?apikey=88cd9ae0&s=${word}`
    );
    const movieData = await response.json();

    // 불러온 데이터를 이용해 html 요소 만들기
    for (let movie of movieData.Search) {
        const ul = document.querySelector('ul');
        const div = document.createElement('div');
        const img = document.createElement('img');
        const p = document.createElement('p');

        img.src = movie.Poster;
        img.alt = movie.imdbID;
        p.innerText = movie.Title;
        div.append(img, p);
        ul.append(div);
    }
}

// getMovieData(); // 함수 호출하여 실행시킴

// -------------------------------

// JSONPlaceholder API를 사용하여 가짜 데이터로 CRUD 작업을 수행하는 예시
// JSONPlaceholder API : json 형태의 mock data (더미 데이터)를 주는 open API
// 버튼 만들어 onclick 으로 연결해서 보여주기
// https://jsonplaceholder.typicode.com/
// 예시(guide) : https://jsonplaceholder.typicode.com/guide/

// post, delete 해보기
// 특정 게시물을 가져오는 함수
const getPost = () => {
    fetch('https://jsonplaceholder.typicode.com/posts/1')
        .then((response) => response.json())
        .then((json) => console.log(json));
};

// 새로운 게시물을 생성하는 함수
const postPost = () => {
    fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        // JavaScript 값이나 객체를 JSON 문자열로 변환
        body: JSON.stringify({
            title: 'foo',
            body: 'bar',
            userId: 1,
        }),
        headers: {
            'Content-type': 'application/json; charset=UTF-8',
        },
    })
        .then((response) => response.json())
        .then((json) => console.log(json))
        .catch((err) => console.error('Request failed', err));
};

// 특정 게시물을 수정하는 함수
const putPost = () => {
    fetch('https://jsonplaceholder.typicode.com/posts/1', {
        method: 'PUT',
        body: JSON.stringify({
            id: 1,
            title: 'foo',
            body: 'bar',
            userId: 1,
        }),
        headers: {
            'Content-type': 'application/json; charset=UTF-8',
        },
    })
        .then((response) => response.json())
        .then((json) => console.log(json));
};

// 특정 게시물의 일부 내용을 수정하는 함수
const patchPost = () => {
    fetch('https://jsonplaceholder.typicode.com/posts/1', {
        method: 'PATCH',
        body: JSON.stringify({
            title: 'foo',
        }),
        headers: {
            'Content-type': 'application/json; charset=UTF-8',
        },
    })
        .then((response) => response.json())
        .then((json) => console.log(json));
};

// 특정 게시물을 삭제하는 함수
const deletePost = () => {
    fetch('https://jsonplaceholder.typicode.com/posts/1', {
        method: 'DELETE',
    })
        .then((response) => response.json())
        .then((json) => console.log('Delete response', json))
        .catch((err) => console.error('Request failed', err));
};

// 다른 post, delete 가능한 open API https://reqres.in/

// -------------------------------
// exPost 먼저!!!
// -------------------------------

// util 사용 방법 배우기
// 매번 동일한 코드 작성하는 것 좋지 않음
// 이런 경우 함수화 해 사용한다고 했음 -> util
// util 함수를 만들고 사용하는 것 배워보자
// -------------------------------

// util 함수로 http 요청 사용하기
// 반복돠는 코드는 함수로 만들어 사용하면 불필요한 코드 반복을 줄일 수 았음
// 유지보수가 쉬워짐
// 각 함수에 끼워넣기!
// import { requestFunc } from './03_util.js';

// // 게시물 가져오기 (GET 요청)
// const getPost2 = () => {
//   requestFunc(1, 'GET')
//     .then((data) => console.log(data))
//     .catch((error) => console.error(error));
// };

// // 새로운 게시물 생성하기 (POST 요청)
// const postPost2 = () => {
//   requestFunc(1, 'POST', {
//     title: 'foo',
//     body: 'bar',
//     userId: 1,
//   })
//     .then((data) => console.log(data))
//     .catch((error) => console.error(error));
// };

// // 게시물 수정하기 (PUT 요청)
// const putPost2 = () => {
//   requestFunc(1, 'PUT', {
//     id: 1,
//     title: 'Updated Title',
//     body: 'Updated body',
//     userId: 1,
//   })
//     .then((data) => console.log(data))
//     .catch((error) => console.error(error));
// };

// // 게시물의 일부 내용 수정하기 (PATCH 요청)
// const patchPost2 = () => {
//   requestFunc(1, 'PATCH', {
//     title: 'Partially Updated Title',
//   })
//     .then((data) => console.log(data))
//     .catch((error) => console.error(error));
// };

// // 게시물 삭제하기 (DELETE 요청)
// const deletePost2 = () => {
//   requestFunc(1, 'DELETE')
//     .then((data) => console.log('Delete response', data))
//     .catch((error) => console.error(error));
// };

// getPost2();
// postPost2();
// putPost2();
// patchPost2();
// deletePost2();

// -------------------------------

// Fetch API 사용하여 JSON 데이터 로드
// 'data.json' 파일에서 JSON 데이터를 가져옴

fetch('./data.json').then((response) => console.log(response));

fetch('./data.json')
    .then((response) => response.json()) // 응답을 JSON으로 변환
    .then((data) => {
        console.log(data); // 변환된 데이터를 콘솔에 출력
        // 여기에 데이터를 웹 페이지에 표시하는 로직을 추가할 수 있음
    })
    .catch((error) => {
        console.error('Error loading JSON:', error); // 데이터 로드 실패 시 오류 메시지를 출력
    });

fetch('./data.json')
    .then((response) => {
        console.log(response);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        return response.json();
    })
    .then((data) => console.log(data))
    .catch((error) => console.error('Error fetching data:', error));

// -------------------------------
// search.js, detail.js에서 data.json 사용하도록 수정하기
