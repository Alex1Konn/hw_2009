import { useState } from 'react';
import UserCard from './UserCard';

function App() {
  // Создаем состояние для возраста и цвета
  const [age, setAge] = useState(36);
  const [color, setColor] = useState('#ffcccc');

  // Функция для увеличения возраста
  const handleAgeChange = () => {
    setAge(age + 1);
  };

  // Функция для смены цвета (случайный выбор из списка)
  const handleColorChange = () => {
    const colors = ['#ffcccc', '#ccffcc', '#ccccff', '#ffffcc'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    setColor(randomColor);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Управление Props</h1>
      
      {/* Кнопки управления */}
      <div style={{ marginBottom: '20px' }}>
        <button onClick={handleAgeChange}>Изменить возраст (+1)</button>
        <button onClick={handleColorChange} style={{ marginLeft: '10px' }}>Изменить цвет</button>
      </div>

      {/* Передаем данные в дочерний компонент через props */}
      <UserCard 
        name="Aleksandra" 
        age={age} 
        color={color} 
      />
    </div>
  );
}

export default App;