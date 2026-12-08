<?php
// Conexión y esquema de Pregón Habana.
// Las credenciales están en config.php, que no se sube al repositorio.
declare(strict_types=1);

define('PH_FALTA_CONFIG', !file_exists(__DIR__.'/config.php'));
if (!PH_FALTA_CONFIG) require __DIR__.'/config.php';

// Comprueba que config.php trae lo imprescindible.
function config_incompleta(): array {
  $f = [];
  foreach (['DB_NAME','DB_USER','DB_PASS'] as $c) {
    if (!defined($c) || constant($c) === '') $f[] = $c;
  }
  return $f;
}

// Si quedo el texto de ejemplo, el sitio no arranca: una clave de ejemplo
// publicada en el repositorio dejaria la moderacion abierta a cualquiera.
$ph_ejemplo = [];
foreach (['DB_NAME','DB_USER','DB_PASS','ADMIN_CLAVE'] as $c) {
  if (defined($c) && strpos((string)constant($c), 'PON_AQUI') !== false) $ph_ejemplo[] = $c;
}
if ($ph_ejemplo) {
  http_response_code(503);
  exit(json_encode(['ok'=>false,'paso'=>'config',
    'error'=>'En config.php sigue el texto de ejemplo en: '.implode(', ', $ph_ejemplo).'. Pon los valores reales.'],
    JSON_UNESCAPED_UNICODE));
}

function db(): PDO {
  static $pdo = null;
  if ($pdo) return $pdo;
  $ult = null;
  // En Hostinger la base está en la misma máquina. Probamos socket y TCP.
  foreach (['localhost', '127.0.0.1'] as $h) {
    $dsn = 'mysql:host='.$h.';dbname='.DB_NAME.';charset=utf8mb4';
    if ($h === '127.0.0.1') $dsn = 'mysql:host=127.0.0.1;port=3306;dbname='.DB_NAME.';charset=utf8mb4';
    try {
      $pdo = new PDO($dsn, DB_USER, DB_PASS,
        [PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION,
         PDO::ATTR_DEFAULT_FETCH_MODE=>PDO::FETCH_ASSOC,
         PDO::ATTR_EMULATE_PREPARES=>false]);
      return $pdo;
    } catch (Throwable $e) { $ult = $e; }
  }
  throw $ult;
}

// Traduce el fallo a algo entendible, sin revelar credenciales.
function motivo_fallo(Throwable $e): string {
  $m = $e->getMessage();
  if (strpos($m, '1045') !== false) return 'La contraseña o el usuario de la base de datos no coinciden. Revisa DB_USER y DB_PASS en config.php.';
  if (strpos($m, '1049') !== false) return 'Ese nombre de base de datos no existe. Revisa DB_NAME en config.php.';
  if (strpos($m, '2002') !== false || strpos($m, '2003') !== false) return 'No se puede contactar con el servidor MySQL desde el sitio.';
  if (strpos($m, '1044') !== false || strpos($m, '1142') !== false) return 'El usuario existe pero no tiene permisos sobre esa base de datos.';
  if (strpos($m, 'Undefined constant') !== false || strpos($m, 'undefined constant') !== false) return 'config.php no define bien las constantes. Comprueba que empieza por <?php y que cada línea es define(...);';
  return 'Fallo al preparar las tablas.';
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
    fotos TEXT,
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

  $p->exec("CREATE TABLE IF NOT EXISTS pagos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    concepto VARCHAR(20) NOT NULL,
    anuncio_id INT DEFAULT NULL,
    importe DECIMAL(10,2) NOT NULL DEFAULT 0,
    moneda VARCHAR(5) NOT NULL DEFAULT 'USD',
    pasarela VARCHAR(20) NOT NULL DEFAULT 'paypal',
    referencia VARCHAR(64) NOT NULL,
    pagador VARCHAR(120) DEFAULT '',
    situacion VARCHAR(16) NOT NULL DEFAULT 'pendiente',
    ip VARCHAR(45) DEFAULT '',
    creado DATETIME NOT NULL,
    UNIQUE KEY (referencia),
    INDEX (anuncio_id), INDEX (situacion)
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

  columnas_que_faltan($p);
}

// Anade columnas nuevas a tablas que ya existen, sin tocar lo que hay.
function columnas_que_faltan(PDO $p): void {
  $nuevas = [
    'contenedores' => [
      'ref'      => "VARCHAR(10) DEFAULT ''",
      'detalles' => "TEXT",
      'orden'    => "INT NOT NULL DEFAULT 0",
    ],
    'anuncios' => [
      'orden' => "INT NOT NULL DEFAULT 0",
    ],
  ];
  foreach ($nuevas as $tabla => $cols) {
    $st = $p->prepare("SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS
                       WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = ?");
    $st->execute([$tabla]);
    $hay = array_column($st->fetchAll(), 'COLUMN_NAME');
    foreach ($cols as $nombre => $tipo) {
      if (!in_array($nombre, $hay, true)) {
        $p->exec("ALTER TABLE `$tabla` ADD COLUMN `$nombre` $tipo");
      }
    }
  }
}
