import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pg;

const pool = new Pool({
  user: process.env.PGUSER,
  host: process.env.PGHOST,
  database: process.env.PGDATABASE,
  password: process.env.PGPASSWORD,
  port: parseInt(process.env.PGPORT || '5432', 10),
});

pool.connect()
  .then(client => {
    console.log('Conexión inicial a PostgreSQL exitosa.');
    client.release();
  })
  .catch(err => {
    console.error('Error de conexión a PostgreSQL:', err.message);
  });

export default pool;
