import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [users, setUsers] = useState([]);

  // useEffect спрацює один раз при завантаженні сторінки
  useEffect(() => {
    //GET-запит до публічного API
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(response => response.json()) // Конвертуємо відповідь у JSON
      .then(data => setUsers(data))      // Зберігаємо дані у state
      .catch(error => console.error("Помилка завантаження:", error));
  }, []);

  return (
    <main className="container">
      <header>
        <h1>Каталог користувачів</h1>
      </header>
      
      <section className="users-grid">
        {}
        {users.map(user => (
          <article key={user.id} className="user-card">
            <h2>{user.name}</h2>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Компанія:</strong> {user.company.name}</p>
          </article>
        ))}
      </section>
    </main>
  );
}

export default App;