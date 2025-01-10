import React, { Component } from 'react';
import LifeCycleClassChild from './LifeCycleClassChild';

export default class LifeCycleClass extends Component {
    // constructor(props) {
    //     super(props);
    //     this.state = {
    //         number: 0,
    //         visible: true,
    //     };
    // }

    state = {
        number: 0,
        visible: true,
    };

    changeNumberState = () => this.setState({ number: this.state.number + 1 });
    changeVisibleState = () => this.setState({ visible: !this.state.visible });
    render() {
        return (
            <>
                <button onClick={this.changeNumberState}>Plus</button>
                <button onClick={this.changeVisibleState}>On / Off</button>
                {this.state.visible && (
                    <LifeCycleClassChild number={this.state.number} />
                )}

                {/* 
                    단축평가 test 
                    true && anything // anything // 논리곱
                    false && anything // false
                    true || anything // true     // 논리합
                    false || anything // anything
                
                */}
                {/* 
                    단축평가 
                    - 불필요한 평가를 건너뛰고 결과를 바로 반환하는 방법.
                    A && B // 논리곱 - 두 값 모두 참일 때 참 반환
                    - A가 참이면 B 반환
                    - A가 거짓이면 B 평가 x -> A 출력

                    A || B // 논리합 - 두 값 중 하나라도 참이면 참 반환.
                    - A가 참이면 B 평가 x -> A 출력
                    - A가 거짓이면 B 반환

                */}
            </>
        );
    }
}
