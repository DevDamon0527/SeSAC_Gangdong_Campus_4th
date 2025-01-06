import React from 'react';

export default function SyntheticEvent() {
    function syntheticEvent(e) {
        console.log('Synthetic Event 버튼 클릭');
        console.log(e); // 콘솔에 찍히는 e 객체는 합성 이벤트
    }
    // * Synthetic Event 란? (합성된, 인공적으로 만들어진)
    // - 리액트에서 제공하는 "합성 이벤트", 브라우저의 기본 DOM 이벤트를 추상화한 객체.
    // - 브라우저마다 이벤트 이름과 종류 등 이벤트를 처리하는 방식이 다르기 때문에
    //   이를 동일하게 처리하기 위해 React에서 사용하는 이벤트 객체.

    /**
     * 특징
     * 1. 리액트가 자체적으로 관리하는 이벤트 객체, 브라우저의 기본 이벤트와 비슷한 인터페이스를 가짐.
     * 2. Cross-Browser Compatibility
     *    - 브라우저별로 이벤트 처리 방식이 다르더라도 브라우저 간 차이를 신경쓰지 않아도 된다.
     * 3. **이벤트 위임** 방식을 사용하여 최상위 요소에서 이벤트를 관리한다.
     *    -> 성능 최적화.
     */

    /**
     * ** 이벤트 위임이란?
     * - 리액트는 개별 DOM 요소에 직접 이벤트 핸들러를 등록하지 않고, "최상위 요소"에 이벤트 핸들러를 등록한 후,
     *   이벤트가 발생하면 이벤트 객체를 트리거된 요소까지 전파한다.
     * [개발 시]
     * - 실제 코드에서 이벤트 위임을 구현할 때는 주로 "부모 요소"에 이벤트 핸들러를 등록.
     *
     * (참고)
     * - 내부적으로는 최상위 요소인 document에 이벤트 핸들러 등록.
     * - DOM 트리 전체에서 발생하는 모든 이벤트는 document에서 한 번만 처리되고, 적절한 컴포넌트로 전달하는 방식.
     * - 모든 이벤트 처리를 효율적으로 관리 가능.
     *
     * (참고)
     * [장점]
     * - 많은 요소에 이벤트 핸들러를 개별 등록하면 메모리 사용이 많아짐.
     * - DOM 요소가 동적으로 추가, 제거되어도 일관성 있는 이벤트 처리가 가능해짐.
     */
    // (참고)
    // 합성 이벤트는 React가 모든 브라우저에서 일관된 방식으로 이벤트를 처리할 수 있게 해주는 도구라고 이해하자.

    // e.preventDefault();

    /*  (참고 설명)

            우리가 버튼을 클릭할 때, 클릭 이벤트가 발생하죠? 
            이때 React는 브라우저에서 발생한 네이티브 이벤트를 받아서,
            React만의 합성 이벤트 객체로 바꿔줍니다. 
            그래서 우리는 그 객체를 통해 이벤트를 처리할 수 있게 됩니다.
        */

    function printInputValue(event) {
        console.log(event.target.value);
    }

    return (
        <div>
            <button onClick={syntheticEvent}>SyntheticEvent 콘솔에 찍기</button>
            <br />
            <input
                type="text"
                placeholder="입력하세요"
                onChange={printInputValue}
            />
        </div>
    );
}
