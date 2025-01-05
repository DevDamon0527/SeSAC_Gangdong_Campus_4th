// 클래스 컴포넌트 State
// emmet 단축 명령어
// - 내가 지은 파일명을 클래스 이름으로 가져감.
import React, { Component } from 'react';

export default class Counter extends Component {
    // React 16.3 이후 최신 버전
    // state를 클래스 필드로 선언.
    // state 란?
    // - 컴포넌트의 상태를 관리할 수 있도록 도와주는 객체.
    state = {
        count: 0,
    };

    render() {
        console.log('State : ', this.state);
        console.log('State : ', this.state.count);
        const { count } = this.state;
        return (
            <>
                <div>Counter</div>
                {/* #1. state 값 출력 (구조분해 할당 x)*/}
                <h1>Count : {this.state.count}</h1>
                {/* #1-2. state 값 출력 (구조분해 할당 O) */}
                <h1>Count : {count}</h1>
                {/* #2. state 값 변경 하기 */}
                {/* - 직접 변경은 불가능 */}
                {/*    ㄴ 직접 변경 시, React가 상태 변경을 감지하지 못해 컴포넌트가 리렌더링 되지 않음. */}
                {/* - setState 메서드 사용. */}
                {/*    ㄴ 컴포넌트의 state를 변경하고, 리렌더링을 트리거하는 메서드. */}
                <button
                    onClick={() => {
                        // this.setState({ count: count + 1 });
                        this.setState({ count: this.state.count + 1 });
                    }}
                >
                    +1
                </button>

                <button
                    onClick={() => {
                        alert(count);
                    }}
                >
                    Alert Number
                </button>
            </>
        );
    }
}

// (참고) setState() 원리.
// - 1. this.state.count 읽기.
// - 2. 새로운 상태 객체 전달.
//       ㄴ this.setState에 {count: this.state.count + 1} 라는 객체 전달.
// - 3. state를 업데이트하고, 리렌더링을 트리거하여 화면에 변경된 값 반영.
