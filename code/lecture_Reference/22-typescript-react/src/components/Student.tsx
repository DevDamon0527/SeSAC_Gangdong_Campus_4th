// 자식 컴포넌트
import React from 'react';

// ## interface 사용한 props 타입 정의
// 학생 데이터를 위한 인터페이스
interface StudentData {
    name: string;
    age: number;
    major: string;
}

// 부모로부터 받을 props 타입 정의
interface StudentProps {
    data: StudentData; // 객체 형태로 전달된 data prop
    children?: React.ReactNode;
    handleClick: (name: string, major: string) => void;
}

// #1. 'function' 선언형 컴포넌트의 타입 정의
// - 'React.FC' 사용 불가
// export default function Student({ data, children, handleClick }: StudentProps) {
//     const { name, age, major } = data;
//     console.log('data >>> ', data);

//     return (
//         <div>
//             <h1>자식 컴포넌트</h1>
//             <div onClick={() => handleClick(name, major)}>
//                 <li>이름 : {name}</li>
//                 <li>나이 : {age}</li>
//                 <li>전공 : {major}</li>
//                 {children}
//             </div>
//         </div>
//     );
// }

// #2. '화살표' 함수 컴포넌트 타입 정의

// "미사용".ver
const Student = ({ data, children, handleClick }: StudentProps) => {
    const { name, age, major } = data;

    return (
        <div>
            <h1>자식 컴포넌트</h1>
            <div onClick={() => handleClick(name, major)}>
                <li>이름 : {name}</li>
                <li>나이 : {age}</li>
                <li>전공 : {major}</li>
                {children}
            </div>
        </div>
    );
};

export default Student;
