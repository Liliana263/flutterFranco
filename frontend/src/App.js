import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './home';
import UsersPage from './register';
import './App.css';


const API_URL = 'http://localhost:9000/api/users';

function App() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  useEffect(() => {
    cargarUsuarios();
  }, []);

  const cargarUsuarios = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setUsers(data);
    } catch {
      alert('Error cargando usuarios');
    }
  };

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const crearUsuario = async e => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) {
      alert('Todos los campos son obligatorios');
      return;
    }

    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (data.error) {
        alert(data.error);
      } else {
        alert('Usuario creado');
        setForm({ name: '', email: '', password: '' });
        cargarUsuarios();
      }
    } catch {
      alert('Error al crear el usuario');
    }
  };

  const eliminarUsuario = async (id) => {
    if (!window.confirm('¿Eliminar este usuario?')) return;
    try {
      const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.error) {
        alert(data.error);
      } else {
        alert('Usuario eliminado');
        cargarUsuarios();
      }
    } catch {
      alert('Error al eliminar el usuario');
    }
  };

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              form={form}
              handleChange={handleChange}
              crearUsuario={crearUsuario}
            />
          }
        />
        <Route
          path="/usuarios"
          element={
            <UsersPage
              users={users}
              eliminarUsuario={eliminarUsuario}
            />
          }
        />
      </Routes>
    </Router>
  );
}

export default App;