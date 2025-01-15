import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import MainPage from './pages/MainPage';
import ProductPage from './pages/ProductPage';

function App() {
    return (
        <>
            <BrowserRouter>
                <Header />
                <Routes>
                    <Route path="/" element={<MainPage />} />
                    <Route path="/products" element={<ProductPage />} />
                    <Route
                        path="/products/:productId"
                        element={<ProductDetailPage />}
                    />
                </Routes>
            </BrowserRouter>
        </>
    );
}

export default App;

// #1. BrowerRouter
/**
 * - 애플리케이션 전체를 감싸서 라우팅을 활성화
 * - SPA (Single Page Application) 에서 브라우저의 주소(URL)를 기반으로 페이지 렌더링 시 사용
 */

// #2. Routes : 여러 Route 컴포넌트를 묶어주는 컨테이너 역할
// #3. Route : 특정 경로에 해당하는 컴포넌트를 렌더링 하는 역할.
//     ㄴ path : 특정 경로 / element : 보여줄 컨텐츠
