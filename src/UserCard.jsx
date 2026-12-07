function UserCard({ name, age, color }) {
  // Логируем каждый рендер, чтобы видеть в консоли, когда компонент обновляется
  console.log("Ререндер UserCard");

  return (
    <div style={{
      border: '2px solid black',
      padding: '20px',
      margin: '10px',
      backgroundColor: color || '#f0f0f0', // Если цвет не передан, будет серый
      borderRadius: '8px',
      width: '200px'
    }}>
      <h3>Имя: {name}</h3>
      <p>Возраст: {age}</p>
    </div>
  );
}

export default UserCard;