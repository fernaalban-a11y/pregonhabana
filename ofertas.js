(function(){
var $=function(i){return document.getElementById(i)},el=function(n){return document.createElement(n)};
function panels(cols,rows){var s='<g transform="skewX(-8) translate(18 0)">',x,y;
for(x=0;x<cols;x++)for(y=0;y<rows;y++)s+='<rect x="'+(x*24)+'" y="'+(y*20)+'" width="22" height="18" rx="1" fill="#1d3f6e" stroke="#8fb4e0"/>';
return s+'</g>'}
function clip(o,i){var t=o.kind==="imo"?(o.ref==="004"?"#c8432b":"#d4761c"):"#2f7fb8",j,snow="";
if(o.kind==="cold")for(j=0;j<9;j++)snow+='<circle class="snow" cx="'+(28+j*34)+'" cy="-6" r="'+(1.6+(j%3)*0.7)+'" fill="#dff0fb" opacity=".85" style="animation-delay:'+((j*0.47)%3.2).toFixed(2)+'s"/>';
var imo=o.kind==="imo"
?'<g class="imo"><rect x="150" y="96" width="21" height="21" transform="rotate(45 160.5 106.5)" fill="#fff" stroke="#8c1f36" stroke-width="2"/><path d="M157 100l4-5 4 5-4 3z" fill="#c8432b"/><path d="M156 108h9v2h-9z" fill="#8c1f36"/></g>'
:'<g class="imo"><path d="M160 96v22M152 101l8 5 8-5M152 113l8-5 8 5M154 97l6 4 6-4" stroke="#dff0fb" stroke-width="2.2" fill="none" stroke-linecap="round"/></g>';
var tag=o.kind==="imo"?"Mercancía peligrosa":"Refrigerado";
return '<div class="clip"><span class="lbl">Clip · '+tag+'</span><span class="dur">0:06</span>'+
'<svg viewBox="0 0 320 200" role="img" aria-label="Animación de un contenedor de '+o.n+' cargándose hacia el puerto de Mariel">'+
'<defs><linearGradient id="sk'+i+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0e4f73"/><stop offset=".62" stop-color="#1c6d8e"/><stop offset="1" stop-color="#2a8aa4"/></linearGradient>'+
'<linearGradient id="se'+i+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d4a63"/><stop offset="1" stop-color="#062c3f"/></linearGradient></defs>'+
'<rect width="320" height="200" fill="url(#sk'+i+')"/>'+
'<circle cx="258" cy="44" r="19" fill="#ffd68a" opacity=".9" class="sun"/>'+
'<g opacity=".3" fill="#e8f1f6"><ellipse cx="60" cy="40" rx="30" ry="8"/><ellipse cx="92" cy="48" rx="20" ry="6"/></g>'+
'<g class="gulls" fill="none" stroke="#e8f1f6" stroke-width="1.6" opacity=".75"><path d="M30 60q5-4 9 0q4-4 9 0"/><path d="M60 46q4-3 7 0q3-3 7 0"/></g>'+snow+
'<path d="M0 134h320v66H0z" fill="url(#se'+i+')"/>'+
'<g class="wave" opacity=".5"><path d="M-320 140q40-8 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0v8H-320z" fill="#3aa0b8"/></g>'+
'<g class="wave w2" opacity=".35"><path d="M-320 150q40-9 80 0t80 0t80 0t80 0t80 0t80 0t80 0t80 0v10H-320z" fill="#7fd4c4"/></g>'+
'<g class="ship"><path d="M34 148h118l-13 20H47z" fill="#17384a"/><rect x="40" y="134" width="106" height="14" fill="#1f4a60"/>'+
'<g fill="'+t+'"><rect x="46" y="120" width="30" height="14" rx="1.5"/><rect x="80" y="120" width="30" height="14" rx="1.5"/><rect x="114" y="120" width="26" height="14" rx="1.5"/></g>'+
'<g fill="#e8f1f6" opacity=".55"><rect x="46" y="106" width="30" height="13" rx="1.5"/><rect x="80" y="106" width="30" height="13" rx="1.5"/></g>'+
'<rect x="118" y="96" width="24" height="24" rx="2" fill="#e8f1f6"/><rect x="123" y="102" width="14" height="7" fill="#0b3d5c"/>'+
'<rect x="128" y="80" width="4" height="17" fill="#e8f1f6"/></g>'+
'<g class="crane"><rect x="236" y="48" width="7" height="92" fill="#cbd9e0"/><rect x="286" y="48" width="7" height="92" fill="#cbd9e0"/>'+
'<rect x="214" y="40" width="96" height="9" rx="2" fill="#e8f1f6"/><rect x="255" y="40" width="4" height="48" fill="#9fb7c4"/></g>'+
'<g class="load"><rect x="140" y="88" width="42" height="30" rx="2.5" fill="'+t+'" stroke="#08202e" stroke-width="1.6"/>'+
'<g stroke="#08202e" stroke-width=".9" opacity=".45"><path d="M148 88v30M156 88v30M164 88v30M172 88v30"/></g>'+imo+'</g>'+
'<path d="M0 168h320v32H0z" fill="#0a2534"/><path d="M0 168h320v4H0z" fill="#17384a"/>'+
'<text x="160" y="190" text-anchor="middle" font-family="Outfit,sans-serif" font-size="11.5" letter-spacing="2.4" fill="#9fc3d2">PUERTO DE MARIEL · CUBA</text>'+
'</svg></div>'}
var esc=function(t){var d=document.createElement("div");d.textContent=t==null?"":String(t);return d.innerHTML};

function tarjetaPropia(o,i){
var a=el("article");a.className="offer";
var det=o.detalles||{},ex="";
(det.extra||[]).forEach(function(p){ex+='<dt>'+esc(p[0])+'</dt><dd>'+esc(p[1])+' USD</dd>'});
var asunto=encodeURIComponent("Oferta YUP-OF-2026-"+(o.ref||o.id)+" - "+(o.producto||""));
a.innerHTML=clip({kind:o.tipo,ref:o.ref,n:o.producto},i)+
'<div class="pad"><span class="pill hot">Oferta '+esc(o.ref||o.id)+' · contenedor completo</span>'+
'<h3>'+esc(o.producto)+'</h3>'+
'<div class="unit">'+esc(o.precio_unidad)+' <small>'+esc(det.upl||"")+'</small></div>'+
'<dl class="specs"><dt>Cantidad</dt><dd>'+esc(o.cantidad)+'</dd>'+
(det.mercancia?'<dt>Mercancía</dt><dd>'+esc(det.mercancia)+' USD</dd>':'')+ex+
'<dt>Contenedor</dt><dd>'+esc(o.contenedor)+'</dd><dt>Embarque</dt><dd>'+esc(o.puertos)+'</dd>'+
(o.naviera?'<dt>Naviera</dt><dd>'+esc(o.naviera)+'</dd>':'')+
(o.partida?'<dt>Partida</dt><dd>'+esc(o.partida)+'</dd>':'')+'</dl>'+
'<div class="total"><span>Total '+esc(o.incoterm||"CFR")+' Mariel</span><b>'+esc(o.total)+' USD</b></div>'+
'<div class="row"><a class="btn btn-p" href="mailto:'+esc(CONTACTO.mail)+'?subject='+asunto+'">Pedir proforma</a>'+
'<a class="btn btn-o" target="_blank" rel="noopener" href="https://wa.me/'+CONTACTO.waLink+'?text='+
encodeURIComponent("Hola, me interesa la oferta YUP-OF-2026-"+(o.ref||o.id))+'">WhatsApp</a></div></div>';
return a}

function tarjetaTercero(o){
var a=el("article");a.className="offer rv";
var c=String(o.contacto||""),asunto=encodeURIComponent("Oferta por contenedor: "+(o.producto||""));
var enlace=c.indexOf("@")>0
 ?'<a class="btn btn-p" href="mailto:'+esc(c)+'?subject='+asunto+'">Escribir al proveedor</a>'
 :'<a class="btn btn-p" target="_blank" rel="noopener" href="https://wa.me/'+c.replace(/[^0-9]/g,"")+'">WhatsApp del proveedor</a>';
a.innerHTML='<div class="pad"><span class="pill">Oferta de un tercero</span>'+
'<h3>'+esc(o.producto)+'</h3>'+
(o.precio_unidad?'<div class="unit">'+esc(o.precio_unidad)+'</div>':'')+
'<dl class="specs">'+
(o.cantidad?'<dt>Cantidad</dt><dd>'+esc(o.cantidad)+'</dd>':'')+
(o.contenedor?'<dt>Contenedor</dt><dd>'+esc(o.contenedor)+'</dd>':'')+
(o.puertos?'<dt>Embarque</dt><dd>'+esc(o.puertos)+'</dd>':'')+'</dl>'+
(o.total?'<div class="total"><span>Total indicado por el vendedor</span><b>'+esc(o.total)+' USD</b></div>':'')+
'<div class="row">'+enlace+'</div>'+
'<p class="nota">Pregón Habana no interviene en esta operación. Confirma los datos antes de pagar nada.</p></div>';
return a}

function cargarOfertas(){
var destino=$("offers");if(!destino)return;
fetch("api.php?a=contenedores",{headers:{Accept:"application/json"}})
.then(function(r){return r.json()})
.then(function(j){
 var lista=(j&&j.ok&&j.ofertas)?j.ofertas:[];
 destino.textContent="";
 var propias=lista.filter(function(o){return +o.propio}),
     otras=lista.filter(function(o){return !+o.propio});
 propias.forEach(function(o,i){destino.append(tarjetaPropia(o,i))});
 if(otras.length){
  var h=el("h3");h.className="sub";h.textContent="Publicadas por otros vendedores";
  destino.append(h);
  otras.forEach(function(o){destino.append(tarjetaTercero(o))})}
 var c=$("nof");
 if(c)c.textContent=lista.length?(lista.length+" oferta"+(lista.length>1?"s":"")+" disponible"+(lista.length>1?"s":"")+" · contacto "+CONTACTO.wa)
                               :"Todavía no hay ofertas publicadas · contacto "+CONTACTO.wa;
 if(window.phReveal)window.phReveal()})
.catch(function(){
 var c=$("nof");if(c)c.textContent="No se pudieron cargar las ofertas. Recarga en un momento."})}
cargarOfertas();

var pv=$("pv");
if(pv){pv.onclick=function(){var p=document.body.classList.toggle("pausa");
pv.textContent=p?"▶ Reanudar los clips":"⏸ Pausar los clips";pv.setAttribute("aria-pressed",p)};
if(matchMedia("(prefers-reduced-motion:reduce)").matches){document.body.classList.add("pausa");
pv.textContent="▶ Reanudar los clips";pv.setAttribute("aria-pressed","true")}}

var fc=$("fc");
if(fc)fc.onsubmit=function(e){e.preventDefault();
var f=e.target,b=f.querySelector("button"),m=$("cmsg"),antes=b.textContent;
if(!f.t.value.trim()||!f.w.value.trim()){m.textContent="Hace falta al menos el producto y un contacto.";return}
var fd=new FormData();
fd.append("producto",f.t.value);fd.append("cantidad",f.q.value);
fd.append("precio_unidad",f.p.value);fd.append("total",f.tot.value);
fd.append("puertos",f.port.value);fd.append("contenedor",f.box.value);
fd.append("contacto",f.w.value);
b.disabled=true;b.textContent="Enviando...";m.textContent="";
fetch("api.php?a=publicar-contenedor",{method:"POST",body:fd})
.then(function(r){return r.json()}).then(function(j){
 b.disabled=false;b.textContent=antes;
 if(j&&j.ok){m.textContent="Oferta recibida. La revisamos y se publica en cuanto la aprobemos.";f.reset()}
 else m.textContent=(j&&j.error)||"No se pudo enviar la oferta."})
.catch(function(){b.disabled=false;b.textContent=antes;
 m.textContent="No hubo conexión con el servidor. Inténtalo otra vez."})};
})();
