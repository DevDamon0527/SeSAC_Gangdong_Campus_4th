import './App.css';
import Button from './Button';
import ClassComponent from './ClassComponent';
import FunctionComponent from './FunctionComponent';
import MultiChild from './MultiChild';
function App() {
    return (
        <div className="App">
            <FunctionComponent />
            <hr />
            <FunctionComponent name="john" age={30} />
            {/* JSX에서 JS 표현식을 평가하는 용도로 사용하는게 {} */}
            {/* {}로 감싸야 React가 이를 JS 숫자로 인식함. */}
            <hr />
            <ClassComponent />
            <hr />
            <ClassComponent place="새싹 강동캠퍼스 5층" />
            <hr />
            {/* children - 단일 자식 요소 전달 */}
            <Button link="https://www.google.com">Google</Button>
            <Button></Button>

            {/* children - 다중 자식 요소 전달 */}

            <MultiChild>
                <b>다중 자식</b>
                <p>요소 전달</p>
                <div>체험 해보기</div>
            </MultiChild>

            <hr />
        </div>
    );
}

export default App;
