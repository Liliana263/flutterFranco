import React from 'react';
import { useNavigate } from 'react-router-dom';
import './index.css';

function Register({ users, eliminarUsuario }) {
  const navigate = useNavigate();

  return (
    <div style={{ maxWidth: 600, margin: 'auto', padding: 20 }}>
      <h1>Usuarios Registrados</h1>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {users.map(user => (
          <li key={user._id} style={{ marginBottom: 15, borderBottom: '1px solid #ccc', paddingBottom: 10 }}>
            <strong>{user.name}</strong> - {user.email}<br />
            <small>ID: {user._id}</small><br />
            <button onClick={() => eliminarUsuario(user._id)}>Eliminar</button>
          </li>
        ))}
      </ul>

      <button onClick={() => navigate('/')}>Volver a Crear Usuario</button>
    </div>
  );
}

export default Register;