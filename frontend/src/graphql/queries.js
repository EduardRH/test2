import { gql } from '@apollo/client';

export const OBTENER_USUARIOS = gql`
  query ObtenerUsuarios {
    obtenerUsuarios {
      id
      nombre
      apellido
      nombre_usuario
      email
      telefono
      direccion
    }
  }
`;
