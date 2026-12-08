(function(){
var $=function(i){return document.getElementById(i)},el=function(n){return document.createElement(n)};
var OF=[{"ref":"001","n":"Lomo de cerdo congelado","hs":"0203.29.00","um":"libras","q":"56,000","pu":"1.63","upl":"USD / libra","merc":"91,280.00","tot":"100,405.00","inc":"CFR","box":"40 pies refrigerado","port":"Houston, TX","nav":"Seaboard","kind":"cold","extra":[["THC/D","125.00"],["Flete","9,000.00"]]},{"ref":"002","n":"Cuarto de pollo congelado","hs":"0207.14.00","um":"cajas de 15 kg","q":"1,693","pu":"23.70","upl":"USD / caja de 15 kg","merc":"40,124.10","tot":"47,649.10","inc":"CFR","box":"40 pies refrigerado","port":"New Orleans, LA","nav":"Seaboard","kind":"cold","extra":[["THC/D","125.00"],["Flete","7,400.00"]]},{"ref":"003","n":"Cilindro de gas licuado de 20 lbs","hs":"2711.12.00","um":"unidades","q":"1,260","pu":"58.57","upl":"USD / cilindro","merc":"73,798.20","tot":"79,528.20","inc":"CIF","box":"40 pies","port":"Everglades, FL","nav":"Por confirmar","kind":"imo","extra":[["Seguro","780.00"],["ISPS/D","50.00"],["THC/D","100.00"],["Recargo IMO","100.00"],["Flete","4,700.00"]]},{"ref":"004","n":"Gasolina UN 1203","hs":"2710.12.10","um":"galones","q":"6,200","pu":"4.86","upl":"USD / galón","merc":"30,132.00","tot":"35,632.00","inc":"CIF","box":"20 pies","port":"Everglades, FL","nav":"Por confirmar","kind":"imo","extra":[["Seguro","75.00"],["ISPS/D","100.00"],["THC/D","120.00"],["Recargo IMO","250.00"],["Flete","4,955.00"]]},{"ref":"005","n":"Recorte (trimming) de cerdo 42 %","hs":"0203.29.00","um":"libras","q":"50,000","pu":"1.27","upl":"USD / libra","merc":"63,500.00","tot":"70,975.00","inc":"CFR","box":"40 pies refrigerado","port":"Wilmington, NC","nav":"Crowley","kind":"cold","extra":[["THC/D","125.00"],["Flete","7,350.00"]]},{"ref":"006","n":"Salchicha de cerdo y pollo","hs":"1601.00.13","um":"cajas de 32 paquetes","q":"1,638","pu":"35.33","upl":"USD / caja de 32 paquetes","merc":"57,870.54","tot":"64,520.54","inc":"CFR","box":"40 pies refrigerado","port":"Everglades, FL","nav":"Crowley","kind":"cold","extra":[["THC/D","250.00"],["Flete","6,400.00"]]},{"ref":"007","n":"Huevo mediano","hs":"0407.21.00","um":"cajas de 12 cartones","q":"903","pu":"35.56","upl":"USD / caja de 360 huevos","merc":"32,110.68","tot":"38,610.68","inc":"CFR","box":"40 pies refrigerado","port":"Everglades, FL","nav":"Crowley","kind":"cold","extra":[["THC/D","100.00"],["Flete","6,400.00"]]}];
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
OF.forEach(function(o,i){
var a=el("article");a.className="offer";
var ex="";o.extra.forEach(function(p){ex+='<dt>'+p[0]+'</dt><dd>'+p[1]+' USD</dd>'});
a.innerHTML=clip(o,i)+'<div class="pad"><span class="pill hot">Oferta '+o.ref+' · contenedor completo</span>'+
'<h3>'+o.n+'</h3><div class="unit">'+o.pu+' <small>'+o.upl+'</small></div>'+
'<dl class="specs"><dt>Cantidad</dt><dd>'+o.q+' '+o.um+'</dd><dt>Mercancía</dt><dd>'+o.merc+' USD</dd>'+ex+
'<dt>Contenedor</dt><dd>'+o.box+'</dd><dt>Embarque</dt><dd>'+o.port+'</dd><dt>Naviera</dt><dd>'+o.nav+'</dd><dt>Partida</dt><dd>'+o.hs+'</dd></dl>'+
'<div class="total"><span>Total '+o.inc+' Mariel</span><b>'+o.tot+' USD</b></div>'+
'<div class="row"><a class="btn btn-p" href="mailto:info@pregonhabana.com?subject='+encodeURIComponent("Oferta YUP-OF-2026-"+o.ref+" - "+o.n)+'">Pedir proforma</a>'+
'<a class="btn btn-o" target="_blank" rel="noopener" href="https://wa.me/34746095274?text='+encodeURIComponent("Hola, me interesa la oferta YUP-OF-2026-"+o.ref)+'">WhatsApp</a></div></div>';
$("offers").append(a)});
var pv=$("pv");
if(pv){pv.onclick=function(){var p=document.body.classList.toggle("pausa");
pv.textContent=p?"▶ Reanudar los clips":"⏸ Pausar los clips";pv.setAttribute("aria-pressed",p)};
if(matchMedia("(prefers-reduced-motion:reduce)").matches){document.body.classList.add("pausa");
pv.textContent="▶ Reanudar los clips";pv.setAttribute("aria-pressed","true")}}
var fc=$("fc");
if(fc)fc.onsubmit=function(e){e.preventDefault();var f=e.target;
var a=document.createElement("article");a.className="offer";
a.innerHTML='<div class="pad"><span class="pill hot">Oferta de un tercero · pendiente de revisión</span>'+
'<h3>'+f.t.value+'</h3><div class="unit">'+f.p.value+'</div>'+
'<dl class="specs"><dt>Cantidad</dt><dd>'+f.q.value+'</dd><dt>Contenedor</dt><dd>'+f.box.value+'</dd>'+
'<dt>Puertos</dt><dd>'+f.port.value+'</dd><dt>Contacto</dt><dd>'+f.w.value+'</dd></dl>'+
'<div class="total"><span>Total puesto en puerto</span><b>'+f.tot.value+' USD</b></div></div>';
$("offers").prepend(a);
$("cmsg").textContent="Enviada. En el sitio real quedaría pendiente de revisión antes de publicarse.";
f.reset();if(window.phReveal)window.phReveal()};
})();
