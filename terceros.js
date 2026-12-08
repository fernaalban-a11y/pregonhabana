// Ofertas por contenedor de terceros: se leen y se guardan en la base de datos.
(function(){
var $=function(i){return document.getElementById(i)};
function esc(t){var d=document.createElement("div");d.textContent=t==null?"":t;return d.innerHTML}

function tarjeta(o){
var a=document.createElement("article");a.className="offer";
var cont=esc(o.contacto),asunto=encodeURIComponent("Oferta por contenedor: "+(o.producto||""));
var enlace=cont.indexOf("@")>0
 ? '<a class="btn btn-p" href="mailto:'+cont+'?subject='+asunto+'">Escribir al proveedor</a>'
 : '<a class="btn btn-p" target="_blank" rel="noopener" href="https://wa.me/'+cont.replace(/[^0-9]/g,"")+'">WhatsApp del proveedor</a>';
a.innerHTML='<div class="pad"><span class="pill hot">Oferta de un tercero</span>'+
'<h3>'+esc(o.producto)+'</h3><div class="unit">'+esc(o.precio_unidad)+'</div>'+
'<dl class="specs"><dt>Cantidad</dt><dd>'+esc(o.cantidad)+'</dd>'+
'<dt>Contenedor</dt><dd>'+esc(o.contenedor)+'</dd>'+
'<dt>Puertos</dt><dd>'+esc(o.puertos)+'</dd></dl>'+
'<div class="total"><span>Total puesto en puerto</span><b>'+esc(o.total)+' USD</b></div>'+
'<div class="row">'+enlace+'</div></div>';
return a}

fetch("api.php?a=contenedores").then(function(r){return r.json()}).then(function(j){
if(!j||!j.ok||!j.ofertas||!j.ofertas.length)return;
var destino=$("offers");if(!destino)return;
j.ofertas.forEach(function(o){if(!+o.propio)destino.append(tarjeta(o))});
if(window.phReveal)window.phReveal()}).catch(function(){});

var fc=$("fc");
if(fc)fc.onsubmit=function(e){e.preventDefault();
var f=e.target,b=f.querySelector("button"),m=$("cmsg");
var fd=new FormData();
fd.append("producto",f.t.value);fd.append("cantidad",f.q.value);
fd.append("precio_unidad",f.p.value);fd.append("total",f.tot.value);
fd.append("puertos",f.port.value);fd.append("contenedor",f.box.value);
fd.append("contacto",f.w.value);
b.disabled=true;var antes=b.textContent;b.textContent="Enviando...";m.textContent="";
fetch("api.php?a=publicar-contenedor",{method:"POST",body:fd})
.then(function(r){return r.json()}).then(function(j){
 b.disabled=false;b.textContent=antes;
 if(j&&j.ok){m.textContent="Oferta recibida. La revisamos y se publica en cuanto la aprobemos.";f.reset()}
 else m.textContent=(j&&j.error)||"No se pudo enviar la oferta."})
.catch(function(){b.disabled=false;b.textContent=antes;
 m.textContent="No hubo conexión con el servidor. Inténtalo otra vez."})};
})();
