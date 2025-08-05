import React from 'react';
import { useNavigate } from 'react-router-dom';

function Home({ form, handleChange, crearUsuario }) {
  const navigate = useNavigate();

  return (
    <div style={{ maxWidth: 600, margin: 'auto', padding: 20 }}>
      <h1>Crear Usuario</h1>

      <form onSubmit={crearUsuario} style={{ marginBottom: 20 }}>
        <input
          name="name"
          placeholder="Nombre"
          value={form.name}
          onChange={handleChange}
          style={{ display: 'block', marginBottom: 10, width: '100%', padding: 8 }}
        />
        <input
          name="email"
          placeholder="Correo"
          value={form.email}
          onChange={handleChange}
          style={{ display: 'block', marginBottom: 10, width: '100%', padding: 8 }}
        />
        <input
          name="password"
          type="password"
          placeholder="Contraseña"
          value={form.password}
          onChange={handleChange}
          style={{ display: 'block', marginBottom: 10, width: '100%', padding: 8 }}
        />
        <button type="submit" style={{ padding: '10px 20px' }}>Crear Usuario</button>
      </form>

      <button onClick={() => navigate('/usuarios')}>Ver Usuarios Registrados</button>
    </div>
  );
}

export default Home;