-- ========================================================
-- CREAR BASE DE DATOS mooncaps
-- ========================================================

DROP DATABASE IF EXISTS mooncaps;
CREATE DATABASE mooncaps;
USE mooncaps;

-- ========================================================
-- TABLA: productos
-- ========================================================

DROP TABLE IF EXISTS productos;

CREATE TABLE productos (
  id INT PRIMARY KEY,
  nombre VARCHAR(255) NOT NULL,
  precio DECIMAL(10,2) NOT NULL,
  img VARCHAR(255) NOT NULL,
  descripcion TEXT
);

INSERT INTO productos (id, nombre, precio, img, descripcion) VALUES
(1, 'Thirty One - Cristals White', 2000, '/gorra1.png', 'Gorra premium con cristales blancos, edición limitada.'),
(2, 'Thirty One - Cristals Black', 2000, '/gorra2.png', 'Elegante diseño negro con incrustaciones brillantes.'),
(3, 'Dandy Hats - I love NY', 3000, '/gorra3.png', 'Modelo clásico de NY con estilo urbano moderno.'),
(4, 'Dandy Hats - NY', 2500, '/gorra4.png', 'Edición sencilla y minimalista inspirada en Nueva York.'),
(5, 'Barbas Hats - B Star Rose Gold', 3600, '/gorra5.png', 'Diseño exclusivo en rose gold, elegante y moderno.'),
(6, 'Barbas Hats - Chrome Gold Edition', 5000, '/gorra6.png', 'Gorra de lujo con acabado metálico dorado brillante.');

-- ========================================================
-- TABLA: carrito
-- ========================================================

DROP TABLE IF EXISTS carrito;

CREATE TABLE carrito (
  id INT AUTO_INCREMENT PRIMARY KEY,
  producto_id INT NOT NULL,
  nombre VARCHAR(255) NOT NULL,
  precio DECIMAL(10,2) NOT NULL,
  img VARCHAR(255) NOT NULL,
  cantidad INT DEFAULT 1,
  fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (producto_id) REFERENCES productos(id)
);
