// components/Layout.jsx
import { Outlet } from 'react-router-dom';
import Header from './Header/Header';
import Footer from './Footer/Footer';

const Layout = () => {
  return (
    <>
      <Header />
      <main style={{ minHeight: '80vh', padding: '20px' }}>
        <Outlet /> {/* Здесь будут меняться страницы (Home, Cases и т.д.) */}
      </main>
      <footer style={{ textAlign: 'center', padding: '20px', borderTop: '1px solid #ddd' }}>
        © 2026 Прокат велосипедов "Звезда"
      </footer>
    </>
  );
};

export default Layout;