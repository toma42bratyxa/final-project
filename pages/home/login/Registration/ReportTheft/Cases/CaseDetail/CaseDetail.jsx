import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import $api from '../api';
import styles from './CaseDetail.module.css';

const CaseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [caseData, setCaseData] = useState(null);
  const [officers, setOfficers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [caseRes, officersRes] = await Promise.all([
          $api.get(`/cases/${id}`),
          $api.get('/officers')
        ]);
        setCaseData(caseRes.data.data);
        // Фильтруем только одобренных сотрудников
        setOfficers(officersRes.data.officers.filter(o => o.approved));
      } catch (error) {
        console.error('Ошибка загрузки:', error);
        alert('Не удалось загрузить данные');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const handleChange = (e) => {
    setCaseData({ ...caseData, [e.target.name]: e.target.value });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    
    // Проверка обязательного комментария при завершении
    if (caseData.status === 'done' && !caseData.resolution) {
      alert('При завершении дела необходимо заполнить финальный комментарий (Resolution)!');
      return;
    }

    try {
      await $api.put(`/cases/${id}`, caseData);
      setIsEditing(false);
      alert('Изменения сохранены');
    } catch (error) {
      alert('Ошибка при сохранении');
    }
  };

  if (loading) return <div className={styles.loader}>Загрузка...</div>;
  if (!caseData) return <div>Запись не найдена</div>;

  return (
    <div className={styles.container}>
      <button onClick={() => navigate('/cases')} className={styles.backBtn}>← К списку</button>
      
      <h1>Детали сообщения № {caseData.licenseNumber}</h1>

      <form onSubmit={handleSave} className={styles.form}>
        <div className={styles.grid}>
          {/* Статус */}
          <div className={styles.field}>
            <label>Статус:</label>
            <select name="status" value={caseData.status} onChange={handleChange}>
              <option value="new">Новый</option>
              <option value="in_progress">В работе</option>
              <option value="done">Завершен</option>
            </select>
          </div>

          {/* Тип велосипеда */}
          <div className={styles.field}>
            <label>Тип велосипеда:</label>
            <select name="type" value={caseData.type} onChange={handleChange}>
              <option value="general">Обычный</option>
              <option value="sport">Спортивный</option>
            </select>
          </div>

          <div className={styles.field}>
            <label>Номер лицензии:</label>
            <input name="licenseNumber" value={caseData.licenseNumber} onChange={handleChange} required />
          </div>

          <div className={styles.field}>
            <label>ФИО владельца:</label>
            <input name="ownerFullName" value={caseData.ownerFullName} onChange={handleChange} required />
          </div>

          <div className={styles.field}>
            <label>Цвет:</label>
            <input name="color" value={caseData.color || ''} onChange={handleChange} />
          </div>

          <div className={styles.field}>
            <label>Дата кражи:</label>
            <input type="date" name="date" value={caseData.date ? caseData.date.split('T')[0] : ''} onChange={handleChange} />
          </div>

          {/* Ответственный сотрудник */}
          <div className={styles.field}>
            <label>Ответственный сотрудник:</label>
            <select name="officer" value={caseData.officer || ''} onChange={handleChange}>
              <option value="">Не назначен</option>
              {officers.map(o => (
                <option key={o._id} value={o._id}>
                  {o.firstName} {o.lastName || o.email}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className={styles.fullField}>
          <label>Дополнительное описание:</label>
          <textarea name="description" value={caseData.description || ''} onChange={handleChange} />
        </div>

        {/* Поле Resolution (только если статус "Завершен") */}
        {caseData.status === 'done' && (
          <div className={`${styles.fullField} ${styles.requiredField}`}>
            <label>Завершающий комментарий (обязательно):</label>
            <textarea 
              name="resolution" 
              value={caseData.resolution || ''} 
              onChange={handleChange} 
              required
            />
          </div>
        )}

        <div className={styles.footerInfo}>
          <p>Создано: {new Date(caseData.createdAt).toLocaleString()}</p>
          <p>Обновлено: {new Date(caseData.updatedAt).toLocaleString()}</p>
        </div>

        <button type="submit" className={styles.saveBtn}>Сохранить изменения</button>
      </form>
    </div>
  );
};

export default CaseDetail;