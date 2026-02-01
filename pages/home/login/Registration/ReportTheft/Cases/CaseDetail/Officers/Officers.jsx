import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import $api from '../api';
import { FaTrash, FaUserCheck, FaUserClock } from 'react-icons/fa';
import styles from './Officers.module.css';

const Officers = () => {
  const [officers, setOfficers] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchOfficers = async () => {
    try {
      const response = await $api.get('/officers');
      setOfficers(response.data.officers);
    } catch (error) {
      console.error('Ошибка при загрузке сотрудников:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOfficers();
  }, []);

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    if (window.confirm('Удалить сотрудника из системы?')) {
      try {
        await $api.delete(`/officers/${id}`);
        setOfficers(officers.filter(o => o._id !== id));
      } catch (error) {
        alert('Ошибка при удалении');
      }
    }
  };

  if (loading) return <div className={styles.loader}>Загрузка списка сотрудников...</div>;

  return (
    <div className={styles.container}>
      <h1>Ответственные сотрудники</h1>
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Статус</th>
              <th>Имя</th>
              <th>Фамилия</th>
              <th>E-mail</th>
              <th>Действия</th>
            </tr>
          </thead>
          <tbody>
            {officers.map((officer) => (
              <tr 
                key={officer._id} 
                onClick={() => navigate(`/officers/${officer._id}`)}
                className={styles.row}
              >
                <td>
                  {officer.approved ? (
                    <span className={styles.approved} title="Одобрен">
                      <FaUserCheck /> Одобрен
                    </span>
                  ) : (
                    <span className={styles.pending} title="Ждет одобрения">
                      <FaUserClock /> Не одобрен
                    </span>
                  )}
                </td>
                <td>{officer.firstName || '-'}</td>
                <td>{officer.lastName || '-'}</td>
                <td>{officer.email}</td>
                <td>
                  <button 
                    onClick={(e) => handleDelete(officer._id, e)}
                    className={styles.deleteBtn}
                  >
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Officers;