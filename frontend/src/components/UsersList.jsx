import React from 'react';
import { useQuery } from '@apollo/client';
import { OBTENER_USUARIOS } from '../graphql/queries.js';

export default function UsersList() {
  const { data, loading, error } = useQuery(OBTENER_USUARIOS);

  return (
    <div className="card">
      <h2 className="card-title">
        <span></span> Base de Datos de Usuarios
      </h2>

      {error && (
        <div className="error-container">
          <strong>Error de conexión:</strong> {error.message}
        </div>
      )}

      {loading ? (
        <div className="spinner-container">
          <div className="spinner"></div>
          <p>Cargando lista de usuarios...</p>
        </div>
      ) : data?.obtenerUsuarios && data.obtenerUsuarios.length > 0 ? (
        <div className="table-container">
          <table className="user-table">
            <thead>
              <tr>
                <th>Usuario</th>
                <th>Contacto</th>
                <th>Dirección</th>
              </tr>
            </thead>
            <tbody>
              {data.obtenerUsuarios.map((usuario) => (
                <tr key={usuario.id}>
                  <td>
                    <div className="user-meta-name">
                      {usuario.nombre} {usuario.apellido}
                    </div>
                    <div className="user-meta-username">@{usuario.nombre_usuario}</div>
                  </td>
                  <td>
                    <div className="user-contact-email">{usuario.email}</div>
                    <div className="user-contact-phone">{usuario.telefono}</div>
                  </td>
                  <td>
                    <div className="user-address">{usuario.direccion}</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="empty-state">
          <span></span>
          <p>No se encontraron usuarios registrados en la base de datos.</p>
        </div>
      )}
    </div>
  );
}
