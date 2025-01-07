// PPT 문제 연습
import React, { useState } from 'react';

export default function Alphabet() {
    // 배열 ex
    // const [alphabet, setAlphabet] = useState(['D', 'e', 'm', 'o']);

    // 배열, 안에는 객체 형태 ex
    const [alphabet, setAlphabet] = useState([
        {
            id: 1,
            alpha: 'a',
        },
        {
            id: 2,
            alpha: 'p',
        },
        {
            id: 3,
            alpha: 'p',
        },
        {
            id: 4,
            alpha: 'l',
        },
        {
            id: 5,
            alpha: 'e',
        },
    ]);

    const [inputAlpha, setInputAlpha] = useState('');

    // #1. 글자 추가 기능
    const addAlpha = () => {
        // [Quiz] input이 빈 값이라면 alphabet 상태가 변경되지 않도록 하기.
        // if (inputAlpha.trim().length === 0) {
        //     return;
        // }

        // *concat (맨 밑 예제 참고)
        // - 배열, 문자열을 결합하는데 사용되는 메서드.
        // - 기존 배열, 문자열을 변경하지 않고, 주어진 배열이나 값들을 "새로운" 배열이나 문자열로 결합하여 반환.
        const newAlpha = alphabet.concat({
            id: alphabet.length + 1,
            alpha: inputAlpha,
        });
        setAlphabet(newAlpha);
        setInputAlpha('');
    };

    // #2. 키보드 이벤트
    const handleKeyDown = (e) => {
        console.log(e);
        console.log(e.nativeEvent.isComposing);

        /**
         * (!) 한글 enter 시, 2개씩 입력되는 현상.
         * - IME(입력기) 사용 시 발생하는 현상.
         * -> IME 문제 해결
         *
         * (참고) IME란?
         * - 사용자가 일반적인 키보드 입력 방식으로 입력할 수 없는 문자나 기호를 입력할 수 있도록 도와주는 소프트웨어.
         * - 조합형 문자를 입력할 때 사용
         *
         * e.nativeEvent.isComposing
         * : 입력 중인 상태를 나타내는 속성.
         * - 주로 한글, 일본어, 중국어 같이 IME를 사용하는 언어를 입력할 때 사용.
         * - IME 입력 방식에서는 글자가 확정되기 전에 여러 번 키 입력이 발생할 수 있음.
         *
         * e.nativeEvent.isComposing === true : 사용자가 IME로 아직 문자 입력 중
         * e.nativeEvent.isComposing === false : 입력이 확정되어 최종 문자로 처리 가능 상태.
         */

        // IME 입력 중일 때는 처리하지 않는다.
        if (e.nativeEvent.isComposing) return; // true

        if (e.code === 'Enter') {
            addAlpha();
        }
        // if (e.keyCode === 13) {
        //     addAlpha();
        // }
    };

    // #3. 글자 삭제 기능
    const deleteAlpha = (targetId) => {
        console.log(targetId); // targetId: 삭제될 요소의 id

        // 삭제할 ID와 일치하지 않는 애들로 새로운 배열 생성
        const newAlpha = alphabet.filter((alpha) => alpha.id !== targetId);
        setAlphabet(newAlpha);
    };

    // #4. *이벤트 위임 방식*
    const handleDoubleClick = (e) => {
        // (참고) 이벤트 핸들러가 ol 요소에 설정되어 있기 때문에,
        // - 이벤트 위임을 통해 이벤트가 발생한 실제 요소가 무엇인지 확인하고,
        //   li 태그인 경우메나 삭제 기능을 실행토록 하기 위함.

        // 이벤트가 발생한 요소가 li 태그인지 확인.
        if (e.target.tagName === 'LI') {
            console.log(e.target);
            // id 속성으로 가져오는 값은 "문자열"로 반환.

            console.log('e.target.id >>> ', e.target.id);
            console.log('타입 : ', typeof e.target.id);

            const targetId = Number(e.target.id);
            deleteAlpha(targetId);
        }
    };

    return (
        <div>
            <h1>Map & Filter</h1>
            <ol>
                {/* 배열 ex */}
                {/* return 키워드 x, 중괄호 x */}
                {/* {alphabet.map((value, idx) => (
                    <li key={idx}>{value}</li>
                ))} */}

                {/* 배열 ex */}
                {/* return 키워드 o */}
                {/* {alphabet.map((value, idx) => {
                    return <li key={idx}>{value}</li>;
                })} */}

                {/* 객체 ex */}
                {/* {alphabet.map((value) => (
                    <li key={value.id}>{value.alpha}</li>
                ))} */}
            </ol>

            {/* #1. 알파벳 추가하기 기능 */}
            <input
                type="text"
                placeholder="알파벳 입력"
                value={inputAlpha}
                onChange={(e) => {
                    setInputAlpha(e.target.value);
                }}
                // [퀴즈] input에서 enter 키 누르면 추가되도록!
                // #2. 키보드 이벤트 핸들러
                onKeyDown={handleKeyDown}
            />
            <button onClick={addAlpha}>ADD</button>

            {/* ** filter 배운 이후 */}
            {/* #3. 알파벳 삭제하기 기능 */}
            <ol>
                {alphabet.map((value) => (
                    <li
                        key={value.id}
                        onDoubleClick={() => deleteAlpha(value.id)}
                    >
                        {value.alpha}
                    </li>
                ))}
            </ol>

            {/* *이벤트 위임* 방식 적용 - 효율성 증가! */}
            <h2>이벤트 위임 방식</h2>
            <ol onDoubleClick={handleDoubleClick}>
                {alphabet.map((value) => (
                    <li key={value.id} id={value.id}>
                        {value.alpha}
                    </li>
                ))}
            </ol>
        </div>
    );
}

// *concat 예제
// let arr1 = [1, 2, 3];
// let arr2 = [4, 5, 6];
// let arr3 = arr1.concat(arr2);

// console.log(arr3); // [1, 2, 3, 4, 5, 6]

// (TMI 설명)
// 함수 실행 / 참조 / 인자 x  에 대한 설명
/**
 * 1. deleteAlpha(value.id)의 의미
    해석: 이 표현은 deleteAlpha 함수를 즉시 실행하고, 그 결과값을 반환한다는 뜻입니다.  그 반환값이 onClick에 전달 
    // 삭제 로직일 뿐, 반환값이 없기 때문에 undefined일 확률이 높음. // 심지어 그 반환값이 onClick 설정됨. 
    // onClick이 발생해도 아무런 효과가 없을 거임.
    즉시 실행: 컴포넌트가 렌더링되는 시점에 deleteAlpha(value.id)가 바로 실행되어 버립니다.
    인자 전달: value.id라는 인자를 함수에 전달하면서 함수를 실행합니다.
    문제점: 이렇게 작성하면 함수가 렌더링 시점에서 실행되어, 이벤트와는 관계없이 함수가 미리 실행되어 버립니다.

 * 2. ()=>deleteAlpha(value.id)의 의미
    해석: 이 표현은 deleteAlpha(value.id)라는 함수 호출을 나중에 실행하도록 준비해둔 "함수 참조"입니다. 
    이 화살표 함수는 "콜백 함수" 역할을 합니다.
    나중에 실행: 컴포넌트가 렌더링될 때 이 함수는 실행되지 않고, 이벤트가 발생할 때만 실행됩니다.
    인자 전달: 이벤트가 발생할 때 value.id라는 인자가 전달되면서 deleteAlpha 함수가 실행됩니다.
    필요성: 인자를 넘겨주는 함수 호출을 연기하기 위해 화살표 함수, 즉 콜백 함수 형태로 작성해야 합니다.

 * 3. deleteAlpha 함수 호출에서 인자 없이 사용하면?
    해석: 만약 deleteAlpha를 인자 없이 호출하려면 그냥 deleteAlpha라고만 작성할 수 있습니다. 
    이 경우 함수는 참조로서 전달됩니다.
    예시: onClick={deleteAlpha}처럼 작성하면, deleteAlpha는 이벤트가 발생할 때 실행되며, 이벤트 핸들러로서 잘 동작합니다.
    문제 없음: 인자를 넘겨줄 필요가 없으므로, 화살표 함수로 감쌀 필요도 없습니다.

 * 요약
    deleteAlpha(value.id)는 즉시 실행을 의미합니다.
    ()=>deleteAlpha(value.id)는 이벤트 발생 시 실행을 의미하며, 인자를 넘겨줄 때 사용됩니다.
    인자가 필요 없으면: 그냥 함수 이름(deleteAlpha)만 전달해도 됩니다.
    따라서, 인자를 넘겨줄 필요가 없으면 deleteAlpha를 그대로 이벤트 핸들러로 전달할 수 있지만, 인자를 넘겨야 하는 경우에는 반드시 화살표 함수 형태로 작성해야 이벤트가 발생할 때 원하는 인자와 함께 함수가 실행되도록 할 수 있습니다.
    
 */
