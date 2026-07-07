import pool from './db.js';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET || 'eduar2001';

export const resolvers = {
  Query: {
    obtenerUsuario: async (_, { id }) => {
      try {
        const queryText = 'SELECT id, nombre, apellido, nombre_usuario, email, telefono, direccion FROM usuarios WHERE id = $1';
        const { rows } = await pool.query(queryText, [id]);
        return rows[0] || null;
      } catch (error) {
        throw new Error('No se pudo obtener el usuario: ' + error.message);
      }
    },
    obtenerUsuarios: async (_, { nombre, email }) => {
      try {
        let queryText = 'SELECT id, nombre, apellido, nombre_usuario, email, telefono, direccion FROM usuarios';
        const values = [];
        const conditions = [];

        if (nombre) {
          values.push(`%${nombre}%`);
          conditions.push(`nombre ILIKE $${values.length}`);
        }
        if (email) {
          values.push(`%${email}%`);
          conditions.push(`email ILIKE $${values.length}`);
        }

        if (conditions.length > 0) {
          queryText += ' WHERE ' + conditions.join(' AND ');
        }

        queryText += ' ORDER BY id DESC';
        const { rows } = await pool.query(queryText, values);
        return rows;
      } catch (error) {
        throw new Error('No se pudo obtener la lista de usuarios: ' + error.message);
      }
    },
    obtenerPublicacion: async (_, { id }) => {
      try {
        const queryText = 'SELECT id, titulo, contenido, fecha_creacion, usuario_id FROM publicaciones WHERE id = $1';
        const { rows } = await pool.query(queryText, [id]);
        return rows[0] || null;
      } catch (error) {
        throw new Error('No se pudo obtener la publicación: ' + error.message);
      }
    },
    obtenerPublicaciones: async (_, { titulo, usuario_id }) => {
      try {
        let queryText = 'SELECT id, titulo, contenido, fecha_creacion, usuario_id FROM publicaciones';
        const values = [];
        const conditions = [];

        if (titulo) {
          values.push(`%${titulo}%`);
          conditions.push(`titulo ILIKE $${values.length}`);
        }
        if (usuario_id) {
          values.push(usuario_id);
          conditions.push(`usuario_id = $${values.length}`);
        }

        if (conditions.length > 0) {
          queryText += ' WHERE ' + conditions.join(' AND ');
        }

        queryText += ' ORDER BY id DESC';
        const { rows } = await pool.query(queryText, values);
        return rows;
      } catch (error) {
        throw new Error('No se pudo obtener la lista de publicaciones: ' + error.message);
      }
    },
  },
  Mutation: {
    registrarUsuario: async (_, { input }) => {
      const { nombre, apellido, nombre_usuario, email, telefono, direccion } = input;
      
      try {
        const queryText = `
          INSERT INTO usuarios (nombre, apellido, nombre_usuario, email, telefono, direccion)
          VALUES ($1, $2, $3, $4, $5, $6)
          RETURNING id, nombre, apellido, nombre_usuario, email, telefono, direccion
        `;
        const values = [nombre, apellido, nombre_usuario, email, telefono, direccion];
        const { rows } = await pool.query(queryText, values);
        const nuevoUsuario = rows[0];

        const token = jwt.sign(
          { id: nuevoUsuario.id, email: nuevoUsuario.email },
          JWT_SECRET,
          { expiresIn: '7d' }
        );

        console.log('NUEVO TOKEN JWT REAL GENERADO Y REGISTRADO EN EL BACKEND');
        console.log(`Usuario ID: ${nuevoUsuario.id}`);
        console.log(`Email:      ${nuevoUsuario.email}`);
        console.log(token);

        return {
          usuario: nuevoUsuario,
          token,
        };
      } catch (error) {
        console.error('Error al registrar usuario en la mutation:', error);
        throw new Error('No se pudo registrar el usuario: ' + error.message);
      }
    },
    crearPublicacion: async (_, { titulo, contenido, usuario_id }) => {
      try {
        const queryText = `
          INSERT INTO publicaciones (titulo, contenido, usuario_id)
          VALUES ($1, $2, $3)
          RETURNING id, titulo, contenido, fecha_creacion, usuario_id
        `;
        const values = [titulo, contenido, usuario_id];
        const { rows } = await pool.query(queryText, values);
        return rows[0];
      } catch (error) {
        console.error('Error al crear publicación:', error);
        throw new Error('No se pudo crear la publicación: ' + error.message);
      }
    },
  },
  Usuario: {
    publicaciones: async (parent) => {
      try {
        const queryText = 'SELECT id, titulo, contenido, fecha_creacion, usuario_id FROM publicaciones WHERE usuario_id = $1 ORDER BY id DESC';
        const { rows } = await pool.query(queryText, [parent.id]);
        return rows;
      } catch (error) {
        console.error(`Error al obtener publicaciones del usuario ${parent.id}:`, error);
        throw new Error('Error al resolver publicaciones del usuario');
      }
    }
  },
  Publicacion: {
    autor: async (parent) => {
      try {
        const queryText = 'SELECT id, nombre, apellido, nombre_usuario, email, telefono, direccion FROM usuarios WHERE id = $1';
        const { rows } = await pool.query(queryText, [parent.usuario_id]);
        return rows[0];
      } catch (error) {
        throw new Error('Error al resolver autor de la publicación');
      }
    }
  }
};
