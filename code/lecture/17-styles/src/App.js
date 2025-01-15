import './App.css';
import BasicCss from './components/BasicCss';
import CssModuleComponents from './components/CssModuleComponents';
import SassComponent from './components/SassComponent';
import StyledComponet from './components/StyledComponet';
function App() {
    return (
        <div className="App">
            {/* <BasicCss></BasicCss> */}
            {/* <CssModuleComponents></CssModuleComponents> */}
            <SassComponent></SassComponent>
            <StyledComponet></StyledComponet>
        </div>
    );
}

export default App;
