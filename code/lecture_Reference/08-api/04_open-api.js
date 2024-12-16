// OMDb API: http://www.omdbapi.com/?i=tt3896198&apikey=3d5f1495
// apikey=3d5f1495
// API 키는 필수
// OMDB API를 사용해 영화 데이터를 비동기적으로 불러오고, 웹 페이지에 표시하는 예시

// (참고)
/**
 * Parameter	Required	Description	Example
 * s	Yes	영화 제목을 검색합니다.	s=Batman
 * type	No	결과 타입: movie, series, episode	type=movie
 * y	No	개봉 연도를 지정합니다.	y=2005
 * page	No	페이지 번호를 지정합니다 (1~100).	page=1
 */

async function getMovieData() {
    let word = 'marvel';
    const h3 = document.querySelector('h3');
    h3.innerText = `영화 키워드 ${word}`;

    // fetch로 데이터 불러오기
    const response = await fetch(
        // `https://www.omdbapi.com?apikey=3d5f1495&s=${word}`
        `https://www.omdbapi.com?apikey=3d5f1495&s=${word}&type=movie&y=2024`
    );
    // (참고)
    // 이미지 URL이 "N/A"일 때 처리하기
    // - Poster가 "N/A"인지 확인한 후, 대체 이미지(default image)를 사용하도록 수정하는게 좋다.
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

getMovieData(); // 함수 호출하여 실행시킴
