export const typeDefs = `#graphql
  type Usuario {
    id: ID!
    nombre: String!
    apellido: String!
    nombre_usuario: String!
    email: String!
    telefono: String!
    direccion: String!
    publicaciones: [Publicacion!]!
  }

  type Publicacion {
    id: ID!
    titulo: String!
    contenido: String!
    fecha_creacion: String!
    usuario_id: ID!
    autor: Usuario!
  }

  type AuthPayload {
    usuario: Usuario!
    token: String!
  }

  input RegistroUsuarioInput {
    nombre: String!
    apellido: String!
    nombre_usuario: String!
    email: String!
    telefono: String!
    direccion: String!
  }

  type Query {
    obtenerUsuario(id: ID!): Usuario
    obtenerUsuarios(nombre: String, email: String): [Usuario!]!
    obtenerPublicacion(id: ID!): Publicacion
    obtenerPublicaciones(titulo: String, usuario_id: ID): [Publicacion!]!
  }

  type Mutation {
    registrarUsuario(input: RegistroUsuarioInput!): AuthPayload!
    crearPublicacion(titulo: String!, contenido: String!, usuario_id: ID!): Publicacion!
  }
`;
