DROP DATABASE IF EXISTS huellitas_perdidas;
CREATE DATABASE huellitas_perdidas;
USE huellitas_perdidas;

-- TABLA USUARIOS
CREATE TABLE usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100),
  correo VARCHAR(100),
  contrasena VARCHAR(255),
  telefono VARCHAR(20)
);

INSERT INTO usuarios (nombre, correo, contrasena, telefono) VALUES
('Test User',   'test@test.com',   '1234', '3000000000'),
('Maria Lopez', 'maria@test.com',  '1234', '3001000001'),
('Carlos Ruiz', 'carlos@test.com', '1234', '3001000002'),
('Ana Torres',  'ana@test.com',    '1234', '3001000003'),
('Luis Gomez',  'luis@test.com',   '1234', '3001000004');

-- TABLA MASCOTAS
CREATE TABLE mascotas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100),
  especie VARCHAR(50),
  raza VARCHAR(50),
  color VARCHAR(50),
  tamano VARCHAR(50),
  sexo VARCHAR(20),
  descripcion TEXT,
  foto VARCHAR(255)
);

INSERT INTO mascotas (nombre, especie, raza, color, tamano, sexo, descripcion) VALUES
('Luna',     'perro', 'labrador',   'negro',    'grande',  'hembra', 'muy juguetona'),
('Max',      'gato',  'siames',     'blanco',   'pequeño', 'macho',  'ojos azules'),
('Rocky',    'perro', 'bulldog',    'cafe',     'mediano', 'macho',  'muy tranquilo'),
('Milo',     'gato',  'criollo',    'gris',     'pequeño', 'macho',  'asustadizo'),
('Toby',     'perro', 'poodle',     'blanco',   'pequeño', 'macho',  'salta mucho'),
('Kira',     'perro', 'pastor',     'negro',    'grande',  'hembra', 'muy protectora'),
('Pelusa',   'gato',  'persa',      'blanco',   'pequeño', 'hembra', 'muy tranquila'),
('Firulais', 'perro', 'criollo',    'marron',   'mediano', 'macho',  'callejero'),
('Tom',      'gato',  'criollo',    'negro',    'pequeño', 'macho',  'curioso'),
('Bobby',    'perro', 'beagle',     'tricolor', 'mediano', 'macho',  'amigable'),
('Nina',     'perro', 'golden',     'dorado',   'grande',  'hembra', 'muy amigable'),
('Simba',    'gato',  'persa',      'naranja',  'pequeño', 'macho',  'tranquilo'),
('Bruno',    'perro', 'criollo',    'negro',    'mediano', 'macho',  'callejero'),
('Loki',     'gato',  'siames',     'gris',     'pequeño', 'macho',  'maulla mucho'),
('Zeus',     'perro', 'husky',      'blanco',   'grande',  'macho',  'ojos azules'),
('Nala',     'gato',  'criollo',    'tricolor', 'pequeño', 'hembra', 'muy dulce'),
('Thor',     'perro', 'rottweiler', 'negro',    'grande',  'macho',  'fuerte'),
('Michi',    'gato',  'criollo',    'gris',     'pequeño', 'hembra', 'asustado'),
('Duke',     'perro', 'doberman',   'negro',    'grande',  'macho',  'alerta'),
('Coco',     'perro', 'pug',        'beige',    'pequeño', 'macho',  'respira raro');

-- TABLA MASCOTAS_PERDIDAS
CREATE TABLE mascotas_perdidas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  id_usuario INT,
  id_mascota INT,
  lugar VARCHAR(100),
  localidad VARCHAR(100),
  barrio VARCHAR(100),
  fecha DATE,
  hora TIME,
  contacto VARCHAR(50),
  recompensa VARCHAR(100),
  descripcion_evento TEXT,
  FOREIGN KEY (id_usuario) REFERENCES usuarios(id),
  FOREIGN KEY (id_mascota) REFERENCES mascotas(id)
);

INSERT INTO mascotas_perdidas (id_usuario, id_mascota, lugar, localidad, barrio, fecha, hora, contacto, recompensa, descripcion_evento) VALUES
(1, 1,  'Bogota', 'Suba',      'Centro', '2026-01-01', '08:00:00', '3001111111', '50000',  'se escapo por la puerta'),
(2, 2,  'Bogota', 'Chapinero', 'Norte',  '2026-01-02', '09:00:00', '3002222222', '30000',  'se perdio en el parque'),
(3, 3,  'Bogota', 'Usaquen',   'Sur',    '2026-01-03', '10:00:00', '3003333333', '80000',  'se escapo del jardin'),
(4, 4,  'Bogota', 'Suba',      'Villa',  '2026-01-04', '11:00:00', '3004444444', null,     'se salio por el balcon'),
(5, 5,  'Bogota', 'Engativa',  'Centro', '2026-01-05', '12:00:00', '3005555555', '20000',  'se perdio paseando'),
(1, 6,  'Bogota', 'Bosa',      'Sur',    '2026-01-06', '13:00:00', '3006666666', '100000', 'se asusto con los fuegos'),
(2, 7,  'Bogota', 'Kennedy',   'Centro', '2026-01-07', '14:00:00', '3007777777', null,     'se escapo de la casa'),
(3, 8,  'Bogota', 'Fontibon',  'Zona',   '2026-01-08', '15:00:00', '3008888888', '50000',  'se perdio en la calle'),
(4, 9,  'Bogota', 'Suba',      'Rincon', '2026-01-09', '16:00:00', '3009999999', null,     'se escapo por la ventana'),
(5, 10, 'Bogota', 'Usme',      'Centro', '2026-01-10', '17:00:00', '3010000000', '40000',  'se perdio en el barrio');

-- TABLA MASCOTAS_ENCONTRADAS
CREATE TABLE mascotas_encontradas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  id_usuario INT,
  id_mascota INT,
  lugar VARCHAR(100),
  localidad VARCHAR(100),
  barrio VARCHAR(100),
  fecha DATE,
  hora TIME,
  contacto VARCHAR(50),
  estado_animal VARCHAR(50),
  esta_en_casa BOOLEAN,
  descripcion_evento TEXT,
  FOREIGN KEY (id_usuario) REFERENCES usuarios(id),
  FOREIGN KEY (id_mascota) REFERENCES mascotas(id)
);

INSERT INTO mascotas_encontradas (id_usuario, id_mascota, lugar, localidad, barrio, fecha, hora, contacto, estado_animal, esta_en_casa, descripcion_evento) VALUES
(2, 11, 'Bogota', 'Suba',      'Centro', '2026-01-11', '08:00:00', '3011111111', 'sano',   true,  'estaba en el parque'),
(3, 12, 'Bogota', 'Chapinero', 'Norte',  '2026-01-12', '09:00:00', '3012222222', 'sano',   true,  'estaba en la calle'),
(4, 13, 'Bogota', 'Usaquen',   'Sur',    '2026-01-13', '10:00:00', '3013333333', 'sano',   false, 'estaba en un callejon'),
(5, 14, 'Bogota', 'Suba',      'Villa',  '2026-01-14', '11:00:00', '3014444444', 'sano',   true,  'estaba en la tienda'),
(1, 15, 'Bogota', 'Engativa',  'Centro', '2026-01-15', '12:00:00', '3015555555', 'sano',   true,  'estaba perdido en avenida'),
(2, 16, 'Bogota', 'Bosa',      'Sur',    '2026-01-16', '13:00:00', '3016666666', 'sano',   false, 'estaba bajo un carro'),
(3, 17, 'Bogota', 'Kennedy',   'Centro', '2026-01-17', '14:00:00', '3017777777', 'sano',   true,  'estaba en el anden'),
(4, 18, 'Bogota', 'Fontibon',  'Zona',   '2026-01-18', '15:00:00', '3018888888', 'herido', false, 'estaba lastimado en la via'),
(5, 19, 'Bogota', 'Suba',      'Rincon', '2026-01-19', '16:00:00', '3019999999', 'sano',   true,  'estaba en el conjunto'),
(1, 20, 'Bogota', 'Usme',      'Centro', '2026-01-20', '17:00:00', '3020000000', 'herido', true,  'estaba debajo de un puente');

-- TABLA ENTREGAS
CREATE TABLE entregas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  id_dueno INT,
  id_encontrador INT,
  id_mascota INT,
  fecha_entrega DATETIME,
  observaciones TEXT,
  FOREIGN KEY (id_dueno) REFERENCES usuarios(id),
  FOREIGN KEY (id_encontrador) REFERENCES usuarios(id),
  FOREIGN KEY (id_mascota) REFERENCES mascotas(id)
);