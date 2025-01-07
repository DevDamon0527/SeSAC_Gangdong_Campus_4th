import React, { useState } from 'react';
import Select from './Select';
import Result from './Result';
import Input from './Input';

// *부모 컴포넌트
// 상태 관리를 한번에 하는 방법.
export default function Prac() {
    // #1. 초기값 설정.
    const [data, setData] = useState({
        fruit: 'apple',
        background: 'black',
        color: 'white',
        content: 'text',
    });
    console.log('data >>> ', data);

    return (
        <>
            {/* props를 넘겨줄건데, setData 함수를 넘겨줘야 state 변경이 가능. */}
            <div>
                <Select setData={setData} />
            </div>
            <div>
                <Input setData={setData} />
            </div>
            <div>
                <Result data={data} />
            </div>
        </>
    );
}
/**
 * (참고)
 * - 우리는 현재 변경되는 데이터들을 상태로 둠. = data
 * - data를 바꾸기 위해서 setData 함수를 사용해야함.
 * - 하위 컴포넌트에서 사용하려면 props로 넘겨줘야 함.
 * - 변경된 데이터들을 가지고 Result 컴포넌트에는 뿌려주기만 하면 됨.
 */
