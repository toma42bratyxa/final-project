import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../store/authSlice';
import styles from './Header.module.css';
import { FaBicycle, FaSignOutAlt, FaUserCircle } from 'react-icons/fa';

const Header = () => {
  const isAuth = useSelector(state => state.auth.isAuth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    if (window.confirm('Вы уверены, что хотите выйти?')) {
      dispatch(logout());
      navigate('/');
    }
  };

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        {/* Логотип */}
        <NavLink to="/" className={styles.logo}>
          <FaBicycle className={styles.logoIcon} />
          <span>BikeRent <span>Safe</span></span>
        </NavLink>

        {/* Навигация */}
        <nav className={styles.nav}>
          <NavLink to="/" className={({ isActive }) => isActive ? styles.active : undefined}>
            Главная
          </NavLink>
          
          <NavLink to="/report" className={({ isActive }) => isActive ? styles.active : undefined}>
            Сообщить о краже
          </NavLink>

          {/* Ссылки только для авторизованных */}
          {isAuth && (
            <>
              <NavLink to="/cases" className={({ isActive }) => isActive ? styles.active : undefined}>
                Список краж
              </NavLink>
              <NavLink to="/officers" className={({ isActive }) => isActive ? styles.active : undefined}>
                Сотрудники
              </NavLink>
            </>
          )}
        </nav>

        {/* Блок авторизации */}
        <div className={styles.authBlock}>
          {isAuth ? (
            <button onClick={handleLogout} className={styles.logoutBtn}>
              <FaSignOutAlt /> Выйти
            </button>
          ) : (
            <div className={styles.guestLinks}>
              <NavLink to="/login">Вход</NavLink>
              <NavLink to="/register" className={styles.regBtn}>Регистрация</NavLink>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;