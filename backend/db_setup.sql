CREATE TABLE IF NOT EXISTS usuarios (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    apellido VARCHAR(100) NOT NULL,
    nombre_usuario VARCHAR(100) UNIQUE NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    telefono VARCHAR(50),
    direccion TEXT
);

CREATE TABLE IF NOT EXISTS publicaciones (
    id SERIAL PRIMARY KEY,
    titulo VARCHAR(255) NOT NULL,
    contenido TEXT NOT NULL,
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    usuario_id INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE
);

INSERT INTO usuarios (nombre, apellido, nombre_usuario, email, telefono, direccion)
VALUES 
('Juan', 'Pérez', 'juanperez', 'juan.perez@example.com', '123456789', 'Calle Falsa 123'),
('María', 'Gómez', 'mariagomez', 'maria.gomez@example.com', '987654321', 'Avenida Siempre Viva 742')
ON CONFLICT (email) DO NOTHING;

TRUNCATE TABLE publicaciones CASCADE;

INSERT INTO publicaciones (titulo, contenido, usuario_id)
SELECT 'Mi Primer Post', 'Este es el contenido de la primera publicación de Juan.', id 
FROM usuarios WHERE email = 'juan.perez@example.com'
LIMIT 1;

INSERT INTO publicaciones (titulo, contenido, usuario_id)
SELECT 'Consejos de Programación', 'Aprender GraphQL con Node.js es muy potente y flexible.', id 
FROM usuarios WHERE email = 'juan.perez@example.com'
LIMIT 1;

INSERT INTO publicaciones (titulo, contenido, usuario_id)
SELECT 'Hola Mundo', 'Esta es la primera publicación de María Gómez en el sistema.', id 
FROM usuarios WHERE email = 'maria.gomez@example.com'
LIMIT 1;
