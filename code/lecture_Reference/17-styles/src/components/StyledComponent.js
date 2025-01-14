import React from 'react';
import styled from 'styled-components';

// #4. styled-components 사용
/**
 * - CSS in JS 방식의 라이브러리. (= 패키치 설치)
 *   ㄴ js안에 css를 작성함.
 * - 컴포넌트 단위로 스타일 관리 가능!
 * - 자동으로 고유한 클래스명이 생성!
 * - props를 기반으로 동적인 스타일 변경 가능!
 *
 * [장점]
 * - JS 파일 안에서 CSS를 정의하여 스타일과 컴포넌트를 하나의 단위로 관리 가능!
 *
 * [단점]
 * - 런타임 성능 이슈
 *   ㄴ 스타일이 런타임에 적용!, 큰 프로젝트에서는 문제가 발생할 수 있음.
 */
// 1) 스타일 정의 (HTML 태그 + 백틱(`) 형식식)
const StyledContainer = styled.div`
    display: flex;
`;

const StyledBox = styled.div`
    width: 100px;
    height: 100px;
    background-color: ${(props) => props.bgColor || 'blue'};

    &:hover {
        transform: translateY(-20px);
    }
`;

export default function StyledComponent() {
    return (
        <StyledContainer>
            <StyledBox bgColor="red">1</StyledBox>
            <StyledBox bgColor="orange">2</StyledBox>
            <StyledBox bgColor="yellow">3</StyledBox>
            <StyledBox>4</StyledBox>
        </StyledContainer>
    );
}
