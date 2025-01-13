import './App.css';
import Faq from './components/Faq';
import UseCallbackPrac from './components/prac/UseCallbackPrac';
import UseMemoPrac from './components/prac/UseMemoPrac';
import Form from './components/react-hook-form/Form';
import { ThemeProvider } from './components/ThemeProvider';
import ThemedComponent from './components/ThemedComponent';
import UseCallbackEx from './components/UseCallbackEx';
import UseCallbackEx2 from './components/UseCallbackEx2';
import UseMemoEx from './components/UseMemoEx';
import UseReducerEx from './components/UseReducerEx';
import useTitle from './hooks/useTitle';
import ThemeMiddle from './components/ThemeMiddle';
import UseReducerPrac from './components/prac/UseReducerPrac';

function App() {
    useTitle('React Hooks 학습중!');
    return (
        <div className="App">
            {/* <UseMemoEx></UseMemoEx> */}
            <hr />
            {/* <UseCallbackEx></UseCallbackEx> */}
            <hr />
            {/* <UseCallbackEx2 postId={7}></UseCallbackEx2> */}
            <hr />
            {/* <UseReducerEx></UseReducerEx> */}
            <hr />
            {/* <Faq></Faq> */}
            <hr />
            {/* <Form></Form> */}
            <hr />
            {/* ThemeProvider로 전체 컴포넌트를 감싸서 Context 값을 사용할 수 있도록 함. */}
            {/* <ThemeProvider>
                <ThemeMiddle></ThemeMiddle>
            </ThemeProvider> */}
            <hr />
            {/* <UseMemoPrac></UseMemoPrac> */}
            <hr />
            {/* <UseCallbackPrac></UseCallbackPrac> */}
            <hr />
            <UseReducerPrac></UseReducerPrac>
        </div>
    );
}

export default App;
