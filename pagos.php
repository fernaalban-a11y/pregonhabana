<?php
// Cobros con PayPal. El importe lo decide SIEMPRE el servidor:
// el navegador solo dice qué concepto quiere pagar, nunca cuánto.
declare(strict_types=1);

// La duración debe coincidir con lo que promete la web (index.html).
const PRECIOS = [
  'destacado'  => ['importe' => 1.00, 'dias' => 1, 'texto' => 'Anuncio destacado 24 horas'],
  'publicidad' => ['importe' => 3.00, 'dias' => 1, 'texto' => 'Espacio prioritario 24 horas'],
];
const MONEDA = 'USD';

function paypal_configurado(): bool {
  return defined('PAYPAL_CLIENT_ID') && PAYPAL_CLIENT_ID !== ''
      && defined('PAYPAL_SECRET') && PAYPAL_SECRET !== ''
      && strpos((string)PAYPAL_CLIENT_ID, 'PON_AQUI') === false;
}

function paypal_base(): string {
  $vivo = defined('PAYPAL_ENTORNO') && PAYPAL_ENTORNO === 'vivo';
  return $vivo ? 'https://api-m.paypal.com' : 'https://api-m.sandbox.paypal.com';
}

function paypal_llamar(string $ruta, ?array $cuerpo, string $token = ''): array {
  $c = curl_init(paypal_base().$ruta);
  $cab = ['Content-Type: application/json'];
  if ($token !== '') $cab[] = 'Authorization: Bearer '.$token;
  else curl_setopt($c, CURLOPT_USERPWD, PAYPAL_CLIENT_ID.':'.PAYPAL_SECRET);
  curl_setopt_array($c, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT        => 25,
    CURLOPT_HTTPHEADER     => $cab,
    CURLOPT_POST           => true,
    CURLOPT_POSTFIELDS     => $cuerpo === null ? 'grant_type=client_credentials' : json_encode($cuerpo),
  ]);
  $r = curl_exec($c);
  $codigo = (int)curl_getinfo($c, CURLINFO_HTTP_CODE);
  $fallo = curl_error($c);
  curl_close($c);
  if ($r === false) throw new RuntimeException('No se pudo contactar con PayPal: '.$fallo);
  $j = json_decode((string)$r, true);
  if (!is_array($j)) throw new RuntimeException('PayPal devolvió algo que no se entiende');
  if ($codigo >= 400) {
    throw new RuntimeException('PayPal rechazó la operación: '.($j['message'] ?? ('código '.$codigo)));
  }
  return $j;
}

function paypal_token(): string {
  $c = curl_init(paypal_base().'/v1/oauth2/token');
  curl_setopt_array($c, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT        => 25,
    CURLOPT_USERPWD        => PAYPAL_CLIENT_ID.':'.PAYPAL_SECRET,
    CURLOPT_POST           => true,
    CURLOPT_POSTFIELDS     => 'grant_type=client_credentials',
    CURLOPT_HTTPHEADER     => ['Content-Type: application/x-www-form-urlencoded'],
  ]);
  $r = curl_exec($c);
  $codigo = (int)curl_getinfo($c, CURLINFO_HTTP_CODE);
  curl_close($c);
  $j = json_decode((string)$r, true);
  if ($codigo >= 400 || empty($j['access_token'])) {
    throw new RuntimeException('PayPal no aceptó las credenciales del sitio');
  }
  return (string)$j['access_token'];
}

function paypal_crear_orden(string $concepto): array {
  $p = PRECIOS[$concepto];
  $t = paypal_token();
  return paypal_llamar('/v2/checkout/orders', [
    'intent' => 'CAPTURE',
    'purchase_units' => [[
      'description' => 'Pregón Habana · '.$p['texto'],
      'amount' => ['currency_code' => MONEDA, 'value' => number_format($p['importe'], 2, '.', '')],
    ]],
    'payment_source' => ['paypal' => ['experience_context' => [
      'shipping_preference' => 'NO_SHIPPING',
      'user_action'         => 'PAY_NOW',
    ]]],
  ], $t);
}

function paypal_capturar(string $orden): array {
  $t = paypal_token();
  return paypal_llamar('/v2/checkout/orders/'.rawurlencode($orden).'/capture', [], $t);
}

// Lee de la respuesta de PayPal lo que de verdad se cobró.
function paypal_cobrado(array $r): array {
  $c = $r['purchase_units'][0]['payments']['captures'][0] ?? null;
  return [
    'estado'    => (string)($c['status'] ?? $r['status'] ?? ''),
    'importe'   => (float)($c['amount']['value'] ?? 0),
    'moneda'    => (string)($c['amount']['currency_code'] ?? ''),
    'captura'   => (string)($c['id'] ?? ''),
    'pagador'   => (string)($r['payer']['email_address'] ?? ''),
  ];
}
