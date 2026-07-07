import React, { useState } from 'react';
import { useMutation } from '@apollo/client';
import { REGISTRAR_USUARIO } from '../graphql/mutations.js';
import { OBTENER_USUARIOS } from '../graphql/queries.js';

export default function UserForm() {
  const [form, setForm] = useState({
    nombre: '',
    apellido: '',
    nombre_usuario: '',
    email: '',
    telefono: '',
    direccion: '',
  });

  const [registrarUsuario, { loading: mutationLoading, error: mutationError }] = useMutation(
    REGISTRAR_USUARIO,
    {
      refetchQueries: [{ query: OBTENER_USUARIOS }],
      onCompleted: (data) => {
        const token = data.registrarUsuario.token;
        
        console.log('====================================================');
        console.log('TOKEN JWT RECIBIDO EN FRONTEND:', token);
        console.log('====================================================');
        
        alert('¡Usuario registrado con éxito!');
        
        setForm({
          nombre: '',
          apellido: '',
          nombre_usuario: '',
          email: '',
          telefono: '',
          direccion: '',
        });
      },
    }
  );

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await registrarUsuario({
        variables: {
          input: form,
        },
      });
    } catch (err) {
      console.error('Error al ejecutar mutation:', err);
    }
  };



  return (
    <div className="card">
      <h2 className="card-title">
        <span>👤</span> Registrar Usuario
      </h2>

      {mutationError && (
        <div className="error-container">
          <strong>Error al registrar:</strong> {mutationError.message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="form-grid">
        <div className="form-group">
          <label className="form-label">Nombre</label>
          <input
            type="text"
            name="nombre"
            value={form.nombre}
            onChange={handleChange}
            placeholder="Juan"
            required
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Apellido</label>
          <input
            type="text"
            name="apellido"
            value={form.apellido}
            onChange={handleChange}
            placeholder="Pérez"
            required
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Nombre de Usuario</label>
          <input
            type="text"
            name="nombre_usuario"
            value={form.nombre_usuario}
            onChange={handleChange}
            placeholder="jperez"
            required
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Correo Electrónico</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="juan.perez@email.com"
            required
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Teléfono</label>
          <input
            type="tel"
            name="telefono"
            value={form.telefono}
            onChange={handleChange}
            placeholder="+56 9 1234 5678"
            required
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Dirección</label>
          <input
            type="text"
            name="direccion"
            value={form.direccion}
            onChange={handleChange}
            placeholder="Av. Providencia 1234, Providencia"
            required
            className="form-input"
          />
        </div>

        <div className="form-grid-full" style={{ marginTop: '10px' }}>
          <button type="submit" disabled={mutationLoading} className="btn">
            {mutationLoading ? 'Registrando...' : 'Registrar'}
          </button>
        </div>
      </form>


    </div>
  );
}
