import './App.css';
import Counter from './Counter';
import { CounterFunction } from './CounterFunction';
import SayFunction from './SayFunction';

function App() {
    return (
        <div className="App">
            <Counter />
            <hr />
            <SayFunction></SayFunction>
            <hr />
            <CounterFunction value={'Plus 1'}></CounterFunction>
        </div>
    );
}

export default App;
