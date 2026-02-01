import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import $api from '../api';
import styles from './Auth.module.css'; 

const Registration = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    clientId: ''
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!formData.email || !formData.password || !formData.clientId) {
      setError('Пожалуйста, заполните обязательные поля');
      return;
    }

    try {
      await $api.post('/auth/sign_up', formData);
      alert('Регистрация успешна! Теперь вы можете войти.');
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Ошибка при регистрации');
    }
  };

  return (
    <div className={styles.authContainer}>
      <h1>Регистрация сотрудника</h1>
      <form className={styles.authForm} onSubmit={handleSubmit}>
        <input type="email" name="email" placeholder="E-mail *" onChange={handleChange} required />
        <input type="password" name="password" placeholder="Пароль *" onChange={handleChange} required />
        <input type="text" name="firstName" placeholder="Имя" onChange={handleChange} />
        <input type="text" name="lastName" placeholder="Фамилия" onChange={handleChange} />
        <input type="text" name="clientId" placeholder="Client ID *" onChange={handleChange} required />
        
        {error && <p className={styles.error}>{error}</p>}
        
        <button type="submit" className={styles.submitBtn}>Зарегистрироваться</button>
      </form>
    </div>
  );
};

export default Registration;