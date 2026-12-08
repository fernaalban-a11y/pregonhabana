<?php
// Catálogo propio de Pregón Habana / Yuplen.
// Se vuelca a la base una sola vez desde el panel. A partir de ahí
// los precios se cambian ahí, no aquí.
declare(strict_types=1);

const WA_PROPIO   = '+34 746 09 52 74';
const MAIL_PROPIO = 'info@pregonhabana.com';

function catalogo_solar(): array {
  return [
    ['Kit solar 6 kW + batería 15 kWh con 8 paneles', 'Kits solares', 4150, 'img/kit8.jpg',
     'Inversor híbrido Infinisolar de 6 kW, batería LiFePO4 de 15 kWh y 8 paneles de 620 W. Incluye accesorios y protecciones. Entrega en La Habana.'],
    ['Kit solar 6 kW + batería 15 kWh con 4 paneles', 'Kits solares', 3690, 'img/kit4.jpg',
     'La versión más económica del kit todo en uno, con 4 paneles de 620 W. Incluye accesorios y protecciones.'],
    ['Panel solar Ronma Skymax 620 W bifacial', 'Paneles', 140, 'img/panel.jpg',
     'N-TOPCon bifacial monocristalino, 23 % de eficiencia, 132 celdas, 2382 × 1134 mm y 33 kg. Precio por panel.'],
    ['Kit 6 kW con 8 paneles, instalación incluida', 'Instalación y servicio técnico', 6200, 'img/prod/kit8-instalado.jpg',
     'El kit completo montado en tu casa por nuestro equipo: estructura, cableado, protecciones y puesta en marcha el mismo día.'],
    ['Kit 6 kW con 4 paneles, instalación incluida', 'Instalación y servicio técnico', 5300, 'img/prod/kit4-instalado.jpg',
     'Kit todo en uno con 4 paneles, instalado y funcionando. Incluye accesorios y protecciones.'],
  ];
}

function catalogo_contenedores(): array {
  return [
    ['001','Lomo de cerdo congelado','0203.29.00','libras','56,000','1.63','USD / libra','91,280.00','100,405.00','CFR','40 pies refrigerado','Houston, TX','Seaboard','cold',[['THC/D','125.00'],['Flete','9,000.00']]],
    ['002','Cuarto de pollo congelado','0207.14.00','cajas de 15 kg','1,693','23.70','USD / caja de 15 kg','40,124.10','47,649.10','CFR','40 pies refrigerado','New Orleans, LA','Seaboard','cold',[['THC/D','125.00'],['Flete','7,400.00']]],
    ['003','Cilindro de gas licuado de 20 lbs','2711.12.00','unidades','1,260','58.57','USD / cilindro','73,798.20','79,528.20','CIF','40 pies','Everglades, FL','Por confirmar','imo',[['Seguro','780.00'],['ISPS/D','50.00'],['THC/D','100.00'],['Recargo IMO','100.00'],['Flete','4,700.00']]],
    ['004','Gasolina UN 1203','2710.12.10','galones','6,200','4.86','USD / galón','30,132.00','35,632.00','CIF','20 pies','Everglades, FL','Por confirmar','imo',[['Seguro','75.00'],['ISPS/D','100.00'],['THC/D','120.00'],['Recargo IMO','250.00'],['Flete','4,955.00']]],
    ['005','Recorte (trimming) de cerdo 42 %','0203.29.00','libras','50,000','1.27','USD / libra','63,500.00','70,975.00','CFR','40 pies refrigerado','Wilmington, NC','Crowley','cold',[['THC/D','125.00'],['Flete','7,350.00']]],
    ['006','Salchicha de cerdo y pollo','1601.00.13','cajas de 32 paquetes','1,638','35.33','USD / caja de 32 paquetes','57,870.54','64,520.54','CFR','40 pies refrigerado','Everglades, FL','Crowley','cold',[['THC/D','250.00'],['Flete','6,400.00']]],
    ['007','Huevo mediano','0407.21.00','cajas de 12 cartones','903','35.56','USD / caja de 360 huevos','32,110.68','38,610.68','CFR','40 pies refrigerado','Everglades, FL','Crowley','cold',[['THC/D','100.00'],['Flete','6,400.00']]],
  ];
}

// Vuelca el catálogo. No duplica: si el título o la referencia ya están, lo salta.
function sembrar_catalogo(PDO $p): array {
  $puestos = ['solar' => 0, 'contenedores' => 0, 'saltados' => 0];

  $existe = $p->prepare("SELECT id FROM anuncios WHERE titulo = ? LIMIT 1");
  $meter  = $p->prepare("INSERT INTO anuncios
    (seccion,titulo,categoria,subcategoria,provincia,municipio,estado,precio,descripcion,
     whatsapp,email,tienda,fotos,destacado,situacion,token,orden,creado,actualizado)
    VALUES ('sol',?,'Energía solar',?,'La Habana','Cerro','Nuevo',?,?,?,?,'Yuplen',?,1,'aprobado',?,?,NOW(),NOW())");
  $i = 0;
  foreach (catalogo_solar() as $x) {
    $i++;
    $existe->execute([$x[0]]);
    if ($existe->fetch()) { $puestos['saltados']++; continue; }
    $meter->execute([$x[0], $x[1], $x[2], $x[4], WA_PROPIO, MAIL_PROPIO,
                     json_encode([$x[3]], JSON_UNESCAPED_UNICODE), bin2hex(random_bytes(16)), $i]);
    $puestos['solar']++;
  }

  $existeC = $p->prepare("SELECT id FROM contenedores WHERE ref = ? AND propio = 1 LIMIT 1");
  $meterC  = $p->prepare("INSERT INTO contenedores
    (ref,producto,cantidad,precio_unidad,total,incoterm,contenedor,puertos,naviera,partida,tipo,
     contacto,propio,situacion,token,orden,creado)
    VALUES (?,?,?,?,?,?,?,?,?,?,?,?,1,'aprobado',?,?,NOW())");
  $detalle = $p->prepare("UPDATE contenedores SET detalles = ? WHERE ref = ? AND propio = 1");
  $j = 0;
  foreach (catalogo_contenedores() as $c) {
    $j++;
    $existeC->execute([$c[0]]);
    if ($existeC->fetch()) { $puestos['saltados']++; continue; }
    $meterC->execute([$c[0], $c[1], $c[4].' '.$c[3], $c[5], $c[8], $c[9], $c[10], $c[11], $c[12], $c[2], $c[13],
                      MAIL_PROPIO, bin2hex(random_bytes(16)), $j]);
    $detalle->execute([json_encode(['upl' => $c[6], 'mercancia' => $c[7], 'extra' => $c[14]], JSON_UNESCAPED_UNICODE), $c[0]]);
    $puestos['contenedores']++;
  }
  return $puestos;
}
