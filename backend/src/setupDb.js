import fs from 'fs';
import path from 'path';
import pool from './db.js';

const sqlPath = path.join(process.cwd(), 'db_setup.sql');
console.log('Leyendo archivo SQL en:', sqlPath);

try {
  const sql = fs.readFileSync(sqlPath, 'utf8');
  console.log('Ejecutando script de inicialización en PostgreSQL...');
  await pool.query(sql);
  console.log('Base de datos configurada exitosamente.');
} catch (error) {
  console.error('Error crítico al ejecutar inicialización de base de datos:', error);
} finally {
  await pool.end();
  process.exit();
}
