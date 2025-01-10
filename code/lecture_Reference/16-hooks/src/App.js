import './App.css';
import UseCallbackEx from './components/UseCallbackEx';
import UseCallbackEx2 from './components/UseCallbackEx2';
import UseMemoEx from './components/UseMemoEx';
import UseReducerEx from './components/UseReducerEx';

function App() {
    return (
        <div className="App">
            {/* <UseMemoEx></UseMemoEx> */}
            <hr />
            {/* <UseCallbackEx></UseCallbackEx> */}
            <hr />
            {/* <UseCallbackEx2 postId={7}></UseCallbackEx2> */}
            <hr />
            <UseReducerEx></UseReducerEx>
        </div>
    );
}

export default App;
