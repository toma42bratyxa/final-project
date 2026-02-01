import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Layout from './components/Layout';
import Home from './pages/Home';
import ReportTheft from './pages/ReportTheft';
import Cases from './pages/Cases';
// ... импорты остальных страниц

function App() {
  const isAuth = useSelector(state => state.auth.isAuth);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="report" element={<ReportTheft />} />
          
          {/* Защищенные роуты */}
          <Route path="cases" element={isAuth ? <Cases /> : <Navigate to="/login" />} />
          <Route path="cases/:id" element={isAuth ? <CaseDetail /> : <Navigate to="/login" />} />
          {/* Аналогично для офицеров */}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}