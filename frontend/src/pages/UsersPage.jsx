import React from 'react';
import UsersList from '../components/UsersList.jsx';

export default function UsersPage() {
  return (
    <div style={styles.page}>
      <header>
        <h1 className="title">Base de Datos de Usuarios</h1>
        <p className="subtitle">
          Listado de perfiles registrados recuperados directamente de PostgreSQL en tiempo real.
        </p>
      </header>
      <div style={styles.content}>
        <UsersList />
      </div>
    </div>
  );
}

const styles = {
  page: {
    animation: 'fadeIn 0.5s ease-out',
  },
  content: {
    maxWidth: '1000px',
    margin: '0 auto',
  },
};
