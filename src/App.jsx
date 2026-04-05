import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");
  const [deadline, setDeadline] = useState("");

  // URL-ul API-ului 
  const API_URL = "http://localhost:5067/api/todo"; 

  // Citim task-urile de la server
  const fetchTasks = async () => {
    try {
      const res = await axios.get(API_URL);
      setTasks(res.data);
    } catch (err) { console.error("Ups! Serverul e pornit?", err); }
  };

  useEffect(() => { fetchTasks(); }, []);

  // Trimitem un task nou
  const addTask = async () => {
  if (!text || !deadline) return alert("Completează și task-ul și data!");

  await axios.post(API_URL, { 
    title: text, 
    deadline: deadline, // Trimitem data selectată
    isCompleted: false 
  });

  setText("");
  setDeadline(""); // Resetăm data
  fetchTasks();
};

return (
    <div className="app-container">
      <div className="header-section">
        <h1 className="main-title">Lista mea de Task-uri</h1>
      </div>

      <div className="input-group">
        {/* Input pentru textul task-ului */}
        <input 
          value={text} 
          onChange={(e) => setText(e.target.value)} 
          placeholder="Ce vrei să faci?" 
          className="todo-input"
        />

        {/* --- ADAUGĂ ACEST INPUT PENTRU DATĂ --- */}
        <input 
          type="date" 
          value={deadline} 
          onChange={(e) => setDeadline(e.target.value)} 
          className="date-input"
        />

        <button onClick={addTask} className="add-button">Adaugă</button>
      </div>

      <ul className="task-list">
        {tasks.map(t => (
          <li key={t.id} className={`task-item ${t.isCompleted ? "done" : ""}`}>
            <div className="task-content">
              <span className="task-text">{t.title}</span>
              
              {/* Afișăm data primită de la server */}
              <span className="deadline-badge">
                  {t.deadline ? new Date(t.deadline).toLocaleDateString('ro-RO') : "Fără termen"}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
  export default App;
