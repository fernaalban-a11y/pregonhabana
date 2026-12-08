<?php
// Copia este archivo como config.php en el servidor y rellena los datos.
// config.php NO se sube al repositorio: contiene las contraseñas.
define('DB_NAME', 'u834042410_pregon');
define('DB_USER', 'u834042410_pregon');
define('DB_PASS', 'PON_AQUI_TU_CONTRASEÑA');

// Clave para entrar al panel de moderación. Inventa una larga y no la compartas.
define('ADMIN_CLAVE', 'PON_AQUI_UNA_CLAVE_LARGA');

// true: los anuncios esperan aprobación antes de verse. false: se publican al instante.
define('MODERACION_PREVIA', true);

// --- Cobros con PayPal ---
// Se sacan de developer.paypal.com > Apps & Credentials.
// Mientras pongas 'sandbox' se cobra con dinero de mentira, para probar.
define('PAYPAL_ENTORNO', 'sandbox');          // 'sandbox' o 'vivo'
define('PAYPAL_CLIENT_ID', 'PON_AQUI_EL_CLIENT_ID');
define('PAYPAL_SECRET', 'PON_AQUI_EL_SECRET');
