import './App.css';
import Faq from './components/Faq';
import Form from './components/react-hook-form/Form';
import { ThemeProvider } from './components/ThemeContext';
import ThemedComponent from './components/ThemedComponent';
import UseCallbackEx from './components/UseCallbackEx';
import UseCallbackEx2 from './components/UseCallbackEx2';
import UseMemoEx from './components/UseMemoEx';
import UseReducerEx from './components/UseReducerEx';
import useTitle from './hooks/useTitle';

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
            <ThemeProvider>
                <ThemedComponent />
            </ThemeProvider>
        </div>
    );
}

export default App;
