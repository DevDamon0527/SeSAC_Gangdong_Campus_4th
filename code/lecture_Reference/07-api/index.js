let promise = new Promise(function (resolve, reject) {
    // 비동기 작업 수행
    let success = true; // 비동기 작업이 성공했다고 가정

    if (success) {
        resolve('작업 성공!');
    } else {
        reject('작업 실패!');
    }
});

promise
    .then(function (result) {
        console.log(result); // 작업 성공! 출력
    })
    .catch(function (error) {
        console.error(error); // 작업 실패! 출력 (만약 실패했다면)
    })
    .finally(function () {
        console.log('작업 완료.'); // 성공/실패 여부와 관계없이 실행
    });
