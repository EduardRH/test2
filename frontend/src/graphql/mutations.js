import { gql } from '@apollo/client';

export const REGISTRAR_USUARIO = gql`
  mutation RegistrarUsuario($input: RegistroUsuarioInput!) {
    registrarUsuario(input: $input) {
      usuario {
        id
        nombre
        apellido
        nombre_usuario
        email
        telefono
        direccion
      }
      token
    }
  }
`;
