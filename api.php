<?php
// API de Pregón Habana. Devuelve siempre JSON.
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
require __DIR__.'/db.php';

function salir($d, int $c = 200) { http_response_code($c); echo json_encode($d, JSON_UNESCAPED_UNICODE); exit; }
function campo(string $k, int $max = 200): string { return mb_substr(trim((string)($_POST[$k] ?? '')), 0, $max); }
function ip(): string { return mb_substr((string)($_SERVER['REMOTE_ADDR'] ?? ''), 0, 45); }
function es_admin(): bool {
  $c = $_POST['clave'] ?? $_GET['clave'] ?? '';
  return defined('ADMIN_CLAVE') && ADMIN_CLAVE !== '' && hash_equals(ADMIN_CLAVE, (string)$c);
}

// Palabras que nunca se publican
const VETADAS = ['arma de fuego','pistola','municion','cocaina','marihuana','pasaporte','carne de identidad','visa falsa'];
function texto_prohibido(string $t): bool {
  $t = mb_strtolower($t);
  foreach (VETADAS as $v) if (mb_strpos($t, $v) !== false) return true;
  return false;
}

function guardar_fotos(): array {
  $out = [];
  if (empty($_FILES['fotos'])) return $out;
  $dir = __DIR__.'/uploads';
  if (!is_dir($dir)) @mkdir($dir, 0755, true);
  $n = is_array($_FILES['fotos']['name']) ? count($_FILES['fotos']['name']) : 0;
  for ($i = 0; $i < min($n, 3); $i++) {
    if ((int)$_FILES['fotos']['error'][$i] !== UPLOAD_ERR_OK) continue;
    $tmp = $_FILES['fotos']['tmp_name'][$i];
    if (filesize($tmp) > 6 * 1024 * 1024) continue;
    $info = @getimagesize($tmp);
    if (!$info) continue;
    $src = null;
    if ($info[2] === IMAGETYPE_JPEG) $src = @imagecreatefromjpeg($tmp);
    elseif ($info[2] === IMAGETYPE_PNG) $src = @imagecreatefrompng($tmp);
    elseif (defined('IMAGETYPE_WEBP') && $info[2] === IMAGETYPE_WEBP) $src = @imagecreatefromwebp($tmp);
    if (!$src) continue;
    $w = imagesx($src); $h = imagesy($src); $max = 1000;
    if ($w > $max || $h > $max) {
      $r = min($max / $w, $max / $h);
      $nw = (int)round($w * $r); $nh = (int)round($h * $r);
      $dst = imagecreatetruecolor($nw, $nh);
      imagefill($dst, 0, 0, imagecolorallocate($dst, 255, 255, 255));
      imagecopyresampled($dst, $src, 0, 0, 0, 0, $nw, $nh, $w, $h);
      imagedestroy($src); $src = $dst;
    }
    $nombre = bin2hex(random_bytes(10)).'.jpg';
    if (imagejpeg($src, $dir.'/'.$nombre, 80)) $out[] = 'uploads/'.$nombre;
    imagedestroy($src);
  }
  return $out;
}

$a = $_GET['a'] ?? '';

// Comprobación de arranque: config.php presente y completo, base accesible.
if (PH_FALTA_CONFIG) {
  salir(['ok'=>false,'paso'=>'config','error'=>'Falta el archivo config.php en public_html'], 503);
}
$faltan = config_incompleta();
if ($faltan) {
  salir(['ok'=>false,'paso'=>'config','error'=>'config.php no define: '.implode(', ', $faltan)], 503);
}
try {
  crear_tablas();
} catch (Throwable $e) {
  error_log('pregon db: '.$e->getMessage());
  salir(['ok'=>false,'paso'=>'base','error'=>motivo_fallo($e),
         'detalle'=> es_admin() ? $e->getMessage() : null], 500);
}

try {
  switch ($a) {

  case 'anuncios': {
    $sec = in_array($_GET['sec'] ?? 'cla', ['cla','sol'], true) ? $_GET['sec'] : 'cla';
    $sql = "SELECT id,seccion,titulo,categoria,subcategoria,provincia,municipio,estado,precio,descripcion,whatsapp,email,tienda,fotos,destacado,creado
            FROM anuncios WHERE seccion=? AND situacion='aprobado'";
    $par = [$sec];
    foreach ([['cat','categoria'],['sub','subcategoria'],['prov','provincia'],['mun','municipio'],['cond','estado']] as $f) {
      if (!empty($_GET[$f[0]])) { $sql .= " AND {$f[1]}=?"; $par[] = mb_substr((string)$_GET[$f[0]], 0, 60); }
    }
    if (!empty($_GET['q'])) { $sql .= " AND (titulo LIKE ? OR descripcion LIKE ?)";
      $q = '%'.mb_substr((string)$_GET['q'], 0, 60).'%'; $par[] = $q; $par[] = $q; }
    $sql .= " ORDER BY destacado DESC, actualizado DESC LIMIT 120";
    $st = db()->prepare($sql); $st->execute($par);
    $r = $st->fetchAll();
    foreach ($r as &$x) { $x['fotos'] = $x['fotos'] ? json_decode($x['fotos'], true) : []; }
    salir(['ok' => true, 'anuncios' => $r]);
  }

  case 'publicar': {
    $titulo = campo('titulo', 120); $desc = campo('descripcion', 3000);
    if ($titulo === '' || $desc === '' || campo('provincia') === '' || campo('categoria') === '')
      salir(['error' => 'Faltan datos obligatorios'], 400);
    if (texto_prohibido($titulo.' '.$desc)) salir(['error' => 'El anuncio incluye algo que no se puede publicar aquí'], 400);
    $st = db()->prepare("SELECT COUNT(*) FROM anuncios WHERE ip=? AND creado > (NOW() - INTERVAL 1 DAY)");
    $st->execute([ip()]);
    if ((int)$st->fetchColumn() >= 10) salir(['error' => 'Has publicado demasiados anuncios hoy. Inténtalo mañana.'], 429);
    $fotos = guardar_fotos();
    $token = bin2hex(random_bytes(16));
    $cat = campo('categoria', 60);
    $sec = $cat === 'Energía solar' ? 'sol' : 'cla';
    $sit = (defined('MODERACION_PREVIA') && MODERACION_PREVIA) ? 'pendiente' : 'aprobado';
    $st = db()->prepare("INSERT INTO anuncios
      (seccion,titulo,categoria,subcategoria,provincia,municipio,estado,precio,descripcion,whatsapp,fotos,situacion,usuario,token,ip,creado,actualizado)
      VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,NOW(),NOW())");
    $st->execute([$sec, $titulo, $cat, campo('subcategoria', 60), campo('provincia', 40), campo('municipio', 40),
      campo('estado', 10) === 'Nuevo' ? 'Nuevo' : 'Usado', (float)($_POST['precio'] ?? 0), $desc,
      campo('whatsapp', 30), $fotos ? json_encode($fotos, JSON_UNESCAPED_UNICODE) : null,
      $sit, campo('usuario', 40), $token, ip()]);
    salir(['ok' => true, 'id' => (int)db()->lastInsertId(), 'token' => $token, 'situacion' => $sit]);
  }

  case 'denunciar': {
    $id = (int)($_POST['id'] ?? 0);
    if ($id <= 0) salir(['error' => 'Anuncio no válido'], 400);
    $st = db()->prepare("INSERT INTO denuncias (anuncio_id,motivo,ip,creado) VALUES (?,?,?,NOW())");
    $st->execute([$id, campo('motivo', 160), ip()]);
    salir(['ok' => true]);
  }

  case 'renovar': {
    $id = (int)($_POST['id'] ?? 0); $tok = campo('token', 32);
    $st = db()->prepare("SELECT renovaciones,dia_renovacion FROM anuncios WHERE id=? AND token=?");
    $st->execute([$id, $tok]); $row = $st->fetch();
    if (!$row) salir(['error' => 'No encontrado'], 404);
    $hoy = date('Y-m-d');
    $n = ($row['dia_renovacion'] === $hoy) ? (int)$row['renovaciones'] : 0;
    if ($n >= 3) salir(['error' => 'Ya lo renovaste 3 veces hoy'], 429);
    $st = db()->prepare("UPDATE anuncios SET renovaciones=?, dia_renovacion=?, actualizado=NOW() WHERE id=?");
    $st->execute([$n + 1, $hoy, $id]);
    salir(['ok' => true, 'restantes' => 2 - $n]);
  }

  case 'eliminar': {
    $id = (int)($_POST['id'] ?? 0); $tok = campo('token', 32);
    if ($id <= 0 || $tok === '') salir(['error' => 'Faltan datos'], 400);
    $st = db()->prepare("UPDATE anuncios SET situacion='retirado', actualizado=NOW() WHERE id=? AND token=?");
    $st->execute([$id, $tok]);
    if (!$st->rowCount()) salir(['error' => 'No encontrado'], 404);
    salir(['ok' => true]);
  }

  case 'contenedores': {
    $st = db()->query("SELECT id,producto,cantidad,precio_unidad,total,incoterm,contenedor,puertos,naviera,partida,tipo,contacto,propio
                       FROM contenedores WHERE situacion='aprobado' ORDER BY propio DESC, creado DESC LIMIT 60");
    salir(['ok' => true, 'ofertas' => $st->fetchAll()]);
  }

  case 'publicar-contenedor': {
    if (campo('producto') === '' || campo('contacto') === '') salir(['error' => 'Faltan datos'], 400);
    $st = db()->prepare("INSERT INTO contenedores
      (producto,cantidad,precio_unidad,total,contenedor,puertos,contacto,token,ip,creado)
      VALUES (?,?,?,?,?,?,?,?,?,NOW())");
    $st->execute([campo('producto', 120), campo('cantidad', 80), campo('precio_unidad', 60), campo('total', 40),
      campo('contenedor', 40), campo('puertos', 120), campo('contacto', 120), bin2hex(random_bytes(16)), ip()]);
    salir(['ok' => true]);
  }

  // ---- moderación (requiere clave) ----
  case 'pendientes': {
    if (!es_admin()) salir(['error' => 'No autorizado'], 403);
    $an = db()->query("SELECT * FROM anuncios WHERE situacion='pendiente' ORDER BY creado LIMIT 100")->fetchAll();
    $co = db()->query("SELECT * FROM contenedores WHERE situacion='pendiente' ORDER BY creado LIMIT 100")->fetchAll();
    $de = db()->query("SELECT d.*, a.titulo FROM denuncias d LEFT JOIN anuncios a ON a.id=d.anuncio_id
                       WHERE d.resuelta=0 ORDER BY d.creado LIMIT 100")->fetchAll();
    // Lo ya publicado, para poder retirarlo sin entrar en la base a mano.
    $ra = db()->query("SELECT * FROM anuncios WHERE situacion<>'pendiente' ORDER BY actualizado DESC LIMIT 40")->fetchAll();
    $rc = db()->query("SELECT * FROM contenedores WHERE situacion<>'pendiente' ORDER BY creado DESC LIMIT 40")->fetchAll();
    salir(['ok' => true, 'anuncios' => $an, 'contenedores' => $co, 'denuncias' => $de,
           'publicados' => $ra, 'publicados_cont' => $rc]);
  }

  case 'moderar': {
    if (!es_admin()) salir(['error' => 'No autorizado'], 403);
    $id = (int)($_POST['id'] ?? 0);
    $tabla = ($_POST['tipo'] ?? 'anuncio') === 'contenedor' ? 'contenedores' : 'anuncios';
    $acc = $_POST['accion'] ?? '';
    if (!in_array($acc, ['aprobado','rechazado','retirado'], true)) salir(['error' => 'Acción no válida'], 400);
    if ($tabla === 'anuncios') {
      $st = db()->prepare("UPDATE anuncios SET situacion=?, motivo=?, actualizado=NOW() WHERE id=?");
      $st->execute([$acc, campo('motivo', 160), $id]);
    } else {
      $st = db()->prepare("UPDATE contenedores SET situacion=? WHERE id=?");
      $st->execute([$acc, $id]);
    }
    salir(['ok' => true]);
  }

  case 'resolver-denuncia': {
    if (!es_admin()) salir(['error' => 'No autorizado'], 403);
    $st = db()->prepare("UPDATE denuncias SET resuelta=1 WHERE id=?");
    $st->execute([(int)($_POST['id'] ?? 0)]);
    salir(['ok' => true]);
  }

  case 'estado': {
    $t = [];
    foreach (['anuncios','contenedores','denuncias','usuarios'] as $tab) {
      $t[$tab] = (int)db()->query("SELECT COUNT(*) FROM `$tab`")->fetchColumn();
    }
    salir(['ok' => true, 'version' => 2, 'base' => DB_NAME, 'tablas' => $t,
           'moderacion_previa' => defined('MODERACION_PREVIA') && MODERACION_PREVIA,
           'clave_admin' => defined('ADMIN_CLAVE') && ADMIN_CLAVE !== '']);
  }

  default: salir(['error' => 'Acción desconocida'], 404);
  }
} catch (Throwable $e) {
  error_log('pregon api: '.$e->getMessage());
  salir(['error' => 'Error interno'], 500);
}
