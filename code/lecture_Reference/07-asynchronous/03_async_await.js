//  비동기처리 방법 v.3
// : async/await

// async 키워드: 함수 앞에 작성
// => async를 붙이는 순간 해당 함수는 프로미스가 아닌 값을 반환하더라도 프로미스로 감싸서 반환

// async function f1() {
//     return 1;
// }

// async function f2() {
//     return Promise.resolve(1);
// }
/**
 * (참고) 그냥 f1() 과 f2()가 반환하는 값이 같다라는 말.
 *  1. f1()
    Async가 선언된 함수는 Promise를 반환
    즉, f1()이 반환하는 값은 Promise.resolve(1)과 동일하게 처리 됨.
    즉시 해결된 Promise 객체를 반환

    2. f2()
    내부에서 Promise.resolve(1)을 반환
    이미 해결된 상태의 promise 반환 이 값은 1을 가짐.

    
 */
// // 화살표 함수에도 async 키워드를 쓸 수 있음
// const f3 = async () => {
//     return 3;
// }

// console.log('f1() >> ', f1()); // Promise { 1 }
// console.log('f2() >> ', f2()); // Promise { <pending> } - 비동기 작업이 아직 완료되지 않은 상태

// f1().then(function (result) {
//     console.log(result);
// })
// f2().then(function (result) {
//     console.log(result);
// })

// Ex2)
// async function myFunction() {
//     return "Hello, World!";
// }

// myFunction().then((result) => {
//     console.log(result);  // "Hello, World!"
// });
// 실제로 myFunction()이 반환하는 것은 Promise.resolve("Hello, World!")

///////////////////////////////////////////
// async/await
// await: 기다리다
// - 성공/실패로 프로미스 객체의 실행이 완료되기를 기다림
// - await 뒤에는 프로미스가 오게 됨
// - **반드시 async 키워드를 사용한 함수 안에서만 await를 사용 가능
// Await: async 함수 내에서 promise가 해결 될 때까지 기다리게 하며, promise의 결과를 반환 값 처럼 다룰 수 있다.

// async/await는 세트다!!!!!!!!!!!!!!!!!!!

function fetchFruits() {
    return new Promise(function (resolve, reject) {
        setTimeout(function () {
            const fruits = ['🥝', '🍇', '🍋'];
            resolve(fruits);
            reject(
                new Error(
                    '알 수 없는 에러 발생!! 아이템을 가져올 수 없습니다ㅜ.ㅜ'
                )
            );
        }, 100);
    });
}

// i) promise then()
fetchFruits()
    .then(function (f) {
        console.log(f);
    })
    .catch(function (err) {
        console.log(err);
    });

// ii) async/await
// async/await 에서는 예외 처리를 try-catch 구문으로 하게 됨!
async function printItems() {
    try {
        const fruits = await fetchFruits(); // [ '🥝', '🍇', '🍋' ]
        // const fruits = fetchFruits(); // Promise { <pending> }
        console.log(fruits);
    } catch (err) {
        console.log(err);
    }
}
printItems();

///////////////////////////////////////////
let product;
let price;

function goMart() {
    console.log('마트에 가서 어떤 음료를 살지 고민한다..');
}

function pickDrink() {
    return new Promise(function (resolve, reject) {
        setTimeout(function () {
            console.log('고민 끝');
            product = '제로 콜라';
            price = 6000;
            // resolve();
            if (price <= 3000) {
                resolve();
            } else {
                reject();
            }
        }, 3000);
    });
}

function pay() {
    console.log(`상품명: ${product} // 가격: ${price}`);
}

function nopay() {
    console.log('금액 부족ㅜㅜ');
}

async function exec() {
    try {
        // 장점) 함수의 실행 순서가 명확히 보인다!!
        goMart();
        await pickDrink(); // 시간이 걸리는 pickDrink() 함수의 작업을 await 키워드로 인해 기다려줌
        pay();
    } catch (err) {
        nopay();
    }
}

exec();
