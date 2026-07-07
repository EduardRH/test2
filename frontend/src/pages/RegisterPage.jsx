import React from 'react';
import UserForm from '../components/UserForm.jsx';

export default function RegisterPage() {
  return (
    <div style={styles.page}>
      <header>
        <h1 className="title">Registro de Usuarios</h1>
        <p className="subtitle">
          Completa el formulario para registrar un nuevo perfil.
        </p>
      </header>
      <div style={styles.content}>
        <UserForm />
      </div>
    </div>
  );
}

const styles = {
  page: {
    animation: 'fadeIn 0.5s ease-out',
  },
  content: {
    maxWidth: '680px',
    margin: '0 auto',
  },
};
