<?php
// Conexión y esquema de Pregón Habana.
// Las credenciales están en config.php, que no se sube al repositorio.
declare(strict_types=1);
if (!file_exists(__DIR__.'/config.php')) {
  http_response_code(503);
  exit(json_encode(['error'=>'Falta config.php en el servidor']));
}
require __DIR__.'/config.php';

function db(): PDO {
  static $pdo = null;
  if ($pdo) return $pdo;
  $pdo = new PDO(
    'mysql:host=127.0.0.1;port=3306;dbname='.DB_NAME.';charset=utf8mb4',
    DB_USER, DB_PASS,
    [PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION,
     PDO::ATTR_DEFAULT_FETCH_MODE=>PDO::FETCH_ASSOC,
     PDO::ATTR_EMULATE_PREPARES=>false]
  );
  return $pdo;
}

function crear_tablas(): void {
  $p = db();
  $p->exec("CREATE TABLE IF NOT EXISTS anuncios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    seccion VARCHAR(8) NOT NULL DEFAULT 'cla',
    titulo VARCHAR(120) NOT NULL,
    categoria VARCHAR(60) NOT NULL,
    subcategoria VARCHAR(60) DEFAULT '',
    provincia VARCHAR(40) NOT NULL,
    municipio VARCHAR(40) DEFAULT '',
    estado VARCHAR(10) NOT NULL DEFAULT 'Usado',
    precio DECIMAL(12,2) NOT NULL DEFAULT 0,
    descripcion TEXT NOT NULL,
    whatsapp VARCHAR(30) DEFAULT '',
    email VARCHAR(120) DEFAULT '',
    tienda VARCHAR(60) DEFAULT '',
    fotos TEXT DEFAULT NULL,
    destacado TINYINT NOT NULL DEFAULT 0,
    destacado_hasta DATETIME DEFAULT NULL,
    situacion VARCHAR(12) NOT NULL DEFAULT 'pendiente',
    motivo VARCHAR(160) DEFAULT '',
    usuario VARCHAR(40) DEFAULT '',
    token CHAR(32) NOT NULL,
    ip VARCHAR(45) DEFAULT '',
    renovaciones INT NOT NULL DEFAULT 0,
    dia_renovacion DATE DEFAULT NULL,
    creado DATETIME NOT NULL,
    actualizado DATETIME NOT NULL,
    INDEX (seccion, situacion, actualizado),
    INDEX (categoria), INDEX (provincia), INDEX (usuario)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");

  $p->exec("CREATE TABLE IF NOT EXISTS contenedores (
    id INT AUTO_INCREMENT PRIMARY KEY,
    producto VARCHAR(120) NOT NULL,
    cantidad VARCHAR(80) NOT NULL,
    precio_unidad VARCHAR(60) NOT NULL,
    total VARCHAR(40) NOT NULL,
    incoterm VARCHAR(10) DEFAULT 'CFR',
    contenedor VARCHAR(40) NOT NULL,
    puertos VARCHAR(120) NOT NULL,
    naviera VARCHAR(60) DEFAULT '',
    partida VARCHAR(20) DEFAULT '',
    tipo VARCHAR(10) DEFAULT 'cold',
    contacto VARCHAR(120) NOT NULL,
    propio TINYINT NOT NULL DEFAULT 0,
    situacion VARCHAR(12) NOT NULL DEFAULT 'pendiente',
    token CHAR(32) NOT NULL,
    ip VARCHAR(45) DEFAULT '',
    creado DATETIME NOT NULL,
    INDEX (situacion, creado)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");

  $p->exec("CREATE TABLE IF NOT EXISTS denuncias (
    id INT AUTO_INCREMENT PRIMARY KEY,
    anuncio_id INT NOT NULL,
    motivo VARCHAR(160) DEFAULT '',
    ip VARCHAR(45) DEFAULT '',
    creado DATETIME NOT NULL,
    resuelta TINYINT NOT NULL DEFAULT 0,
    INDEX (anuncio_id), INDEX (resuelta)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");

  $p->exec("CREATE TABLE IF NOT EXISTS usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario VARCHAR(40) NOT NULL UNIQUE,
    email VARCHAR(120) DEFAULT '',
    telefono VARCHAR(30) DEFAULT '',
    puntos INT NOT NULL DEFAULT 0,
    verificado TINYINT NOT NULL DEFAULT 0,
    creado DATETIME NOT NULL
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");
}
