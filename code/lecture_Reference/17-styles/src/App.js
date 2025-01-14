import './App.css';
import BasicCss from './components/BasicCss';
import CssModuleComponents from './components/CssModuleComponents';
import SassComponent from './components/SassComponent';

function App() {
    return (
        <div className="App">
            {/* <BasicCss></BasicCss> */}
            <CssModuleComponents></CssModuleComponents>
            <SassComponent></SassComponent>
        </div>
    );
}

export default App;
