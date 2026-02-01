import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import $api from '../api';
import styles from './OfficerDetail.module.css';

const OfficerDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [officer, setOfficer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchOfficer = async () => {
      try {
        const response = await $api.get(`/officers/${id}`);
        setOfficer(response.data.data);
      } catch (err) {
        setError('Не удалось загрузить данные сотрудника');
      } finally {
        setLoading(false);
      }
    };
    fetchOfficer();
  }, [id]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setOfficer({
      ...officer,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      // Отправляем только разрешенные поля (email и clientId менять нельзя)
      const { firstName, lastName, approved } = officer;
      await $api.put(`/officers/${id}`, { firstName, lastName, approved });
      alert('Данные сотрудника обновлены');
      navigate('/officers');
    } catch (err) {
      alert('Ошибка при сохранении');
    }
  };

  if (loading) return <div className={styles.loader}>Загрузка...</div>;
  if (error) return <div className={styles.error}>{error}</div>;

  return (
    <div className={styles.container}>
      <button onClick={() => navigate('/officers')} className={styles.backBtn}>
        ← Назад к списку
      </button>

      <h1>Карточка сотрудника</h1>

      <form onSubmit={handleSave} className={styles.form}>
        <div className={styles.field}>
          <label>E-mail (нельзя изменить):</label>
          <input type="email" value={officer.email} disabled className={styles.disabledInput} />
        </div>

        <div className={styles.field}>
          <label>Client ID (нельзя изменить):</label>
          <input type="text" value={officer.clientId} disabled className={styles.disabledInput} />
        </div>

        <div className={styles.field}>
          <label>Имя:</label>
          <input 
            type="text" 
            name="firstName" 
            value={officer.firstName || ''} 
            onChange={handleChange} 
            placeholder="Введите имя"
          />
        </div>

        <div className={styles.field}>
          <label>Фамилия:</label>
          <input 
            type="text" 
            name="lastName" 
            value={officer.lastName || ''} 
            onChange={handleChange} 
            placeholder="Введите фамилию"
          />
        </div>

        <div className={styles.checkboxField}>
          <label>
            <input 
              type="checkbox" 
              name="approved" 
              checked={officer.approved || false} 
              onChange={handleChange} 
            />
            <span>Одобрен (сотрудник может работать в системе)</span>
          </label>
        </div>

        <button type="submit" className={styles.saveBtn}>Сохранить изменения</button>
      </form>
    </div>
  );
};

export default OfficerDetail;