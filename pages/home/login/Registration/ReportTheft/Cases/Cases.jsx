import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import $api from '../api';
import styles from './Cases.module.css';
import { FaTrash, FaEye } from 'react-icons/fa'; // Установите react-icons

const Cases = () => {
  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Загрузка списка краж
  const fetchCases = async () => {
    try {
      const response = await $api.get('/cases');
      setCases(response.data.data); // В API данные обычно вложены в data.data
    } catch (error) {
      console.error('Ошибка при загрузке списка:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCases();
  }, []);

  // Удаление записи
  const handleDelete = async (id, e) => {
    e.stopPropagation(); // Чтобы не срабатывал переход на детальную страницу
    if (window.confirm('Вы уверены, что хотите удалить эту запись?')) {
      try {
        await $api.delete(`/cases/${id}`);
        setCases(cases.filter((item) => item._id !== id));
      } catch (error) {
        alert('Не удалось удалить запись');
      }
    }
  };

  if (loading) return <div className={styles.loader}>Загрузка данных...</div>;

  return (
    <div className={styles.container}>
      <h1>Сообщения о кражах</h1>
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Статус</th>
              <th>Номер лицензии</th>
              <th>Тип</th>
              <th>Владелец</th>
              <th>Дата создания</th>
              <th>Действия</th>
            </tr>
          </thead>
          <tbody>
            {cases.map((item) => (
              <tr 
                key={item._id} 
                onClick={() => navigate(`/cases/${item._id}`)}
                className={styles.row}
              >
                <td>
                  <span className={`${styles.status} ${styles[item.status]}`}>
                    {item.status === 'new' ? 'Новый' : 
                     item.status === 'in_progress' ? 'В работе' : 'Завершен'}
                  </span>
                </td>
                <td>{item.licenseNumber}</td>
                <td>{item.type === 'general' ? 'Обычный' : 'Спорт'}</td>
                <td>{item.ownerFullName}</td>
                <td>{new Date(item.createdAt).toLocaleDateString()}</td>
                <td>
                  <div className={styles.actions}>
                    <button 
                      onClick={(e) => handleDelete(item._id, e)}
                      className={styles.deleteBtn}
                      title="Удалить"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {cases.length === 0 && <p className={styles.empty}>Список пуст</p>}
      </div>
    </div>
  );
};

export default Cases;