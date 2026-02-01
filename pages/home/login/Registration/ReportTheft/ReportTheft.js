const ReportForm = () => {
  const isAuth = useSelector(state => state.auth.isAuth);
  const [officers, setOfficers] = useState([]);

  // Загружаем офицеров только если залогинены
  useEffect(() => {
    if (isAuth) {
      $api.get('/officers').then(res => 
        setOfficers(res.data.officers.filter(o => o.approved))
      );
    }
  }, [isAuth]);

  const handleSubmit = async (values) => {
    const endpoint = isAuth ? '/cases' : '/public/report';
    const data = isAuth ? values : { ...values, clientId: 'ВАШ_ID' };
    try {
      await $api.post(endpoint, data);
      alert('Сообщение отправлено!');
    } catch (e) {
      alert('Ошибка при отправке');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h1>Сообщить о краже</h1>
      <input name="licenseNumber" required placeholder="Номер лицензии" />
      <input name="ownerFullName" required placeholder="ФИО владельца" />
      <select name="type">
        <option value="general">Обычный</option>
        <option value="sport">Спортивный</option>
      </select>
      
      {isAuth && (
        <select name="officer">
          {officers.map(o => (
            <option key={o._id} value={o._id}>{o.firstName} {o.lastName}</option>
          ))}
        </select>
      )}
      <button type="submit">Отправить</button>
    </form>
  );
};