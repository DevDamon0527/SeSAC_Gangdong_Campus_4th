import './App.css';
import ClassComponent from './ClassComponent';
import { FuncComponent } from './FuncComponent';
import SyntheticEvent from './SyntheticEvent';

function App() {
    return (
        <div className="App">
            <SyntheticEvent></SyntheticEvent>
            <hr />
            <FuncComponent></FuncComponent>
            <hr />
            <ClassComponent></ClassComponent>
        </div>
    );
}

export default App;
