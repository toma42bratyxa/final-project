import React from 'react';
import { Link } from 'react-router-dom';
import styles from './Home.module.css';
import { FaBicycle, FaShieldAlt, FaClipboardList } from 'react-icons/fa';

const Home = () => {
  return (
    <div className={styles.home}>
      <section className={styles.hero}>
        <h1>BikeRent Safe</h1>
        <p>Современная система контроля и учёта краж велосипедов. Мы помогаем вернуть ваше имущество.</p>
        <Link to="/report" className={styles.ctaButton}>Сообщить о краже</Link>
      </section>

      <section className={styles.features}>
        <div className={styles.feature}>
          <FaShieldAlt className={styles.icon} />
          <h3>Надёжность</h3>
          <p>Ваши данные под защитой, а заявки обрабатываются опытными сотрудниками.</p>
        </div>
        <div className={styles.feature}>
          <FaClipboardList className={styles.icon} />
          <h3>Учёт</h3>
          <p>Полная база всех случаев хищений с возможностью отслеживания статуса.</p>
        </div>
        <div className={styles.feature}>
          <FaBicycle className={styles.icon} />
          <h3>Сообщество</h3>
          <p>Помогаем компаниям по прокату велосипедов объединять усилия в борьбе с кражами.</p>
        </div>
      </section>
    </div>
  );
};

export default Home;