import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import MainPage from './pages/MainPage';
import ProductPage from './pages/ProductPage';
import ProductDetailPage from './pages/ProductDetailPage';
import NotFound from './pages/NotFound';

function App() {
    return (
        <>
            <BrowserRouter>
                <Header />
                <Routes>
                    <Route path="/" element={<MainPage />} />
                    <Route path="/products" element={<ProductPage />} />
                    <Route
                        // 동적 라우트 설정
                        // - 경로에 콜론(:) 사용
                        // (참고) (:) 다음에 오는 부분은 동적인 값으로 간주!
                        path="/products/:productId"
                        element={<ProductDetailPage />}
                    />
                    <Route path="*" element={<NotFound />} />
                    {/* React router는 위에서 아래로 경로를 매칭 - 위에 배치시 모든 경로를 덮어씌움*/}
                    {/* 그러므로, 와일드카드 경로는 항상 마지막에 배치 */}
                </Routes>
            </BrowserRouter>
        </>
    );
}

export default App;

// #1. BrowerRouter
/**
 * - 애플리케이션 전체를 감싸서 라우팅을 활성화 (최상위 컴포넌트)
 * - HTML5 History API 사용.
 *   ㄴ 주소 표시줄과 동기화하여 URL을 관리하며, SEO, UX를 향상 시킴.
 */

// #2. Routes : 여러 Route 컴포넌트를 묶어주는 컨테이너 역할
// #3. Route : 특정 경로에 해당하는 컴포넌트를 렌더링 하는 역할.
//     ㄴ path : 특정 경로 / element : 보여줄 컨텐츠

/** 
 *  [각각 비교!]
 *  useNavigate: 동적인 경로 이동이 필요할 때 사용 (버튼 클릭, 이벤트 등).
    Link: 정적인 경로 이동을 구현할 때 사용 (네비게이션 메뉴 등).
    Route: 경로와 렌더링할 컴포넌트를 매핑할 때 사용.
 */
