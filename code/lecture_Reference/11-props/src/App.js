import './App.css';
import Button from './Button';
import ClassComponent from './ClassComponent';
import FunctionComponent from './FunctionComponent';

function App() {
    return (
        <div className="App">
            <FunctionComponent />
            <FunctionComponent name="SeSAC 4기" age={3} />
            {/* isTrue={true} */}
            {/* JSX에서 JS 표현식을 평가하는 용도로 사용하는게 {} */}
            {/* {}로 감싸야 React가 이를 JS 숫자로 인식함. */}
            <hr />

            <ClassComponent />
            <ClassComponent name="SeSAC 4기" />
            <hr />

            <Button link="https://www.google.com">Google</Button>
        </div>
    );
}

export default App;
