(function(){
var API="api.php";
var $=function(i){return document.getElementById(i)},
el=function(n,x){var e=document.createElement(n);if(x!=null)e.textContent=x;return e};
var SEC={cla:{list:"list",f:"fcla"},sol:{list:"slist",f:"fsol"}};

// Solo se ven mientras no haya ningún anuncio real en esa sección.
var MUESTRA=[
{sec:"cla",t:"Refrigerador Haier 11 pies",cat:"Electrodomésticos",sub:"Refrigeración",prov:"La Habana",mun:"Playa",cond:"Usado",p:320,d:"Ejemplo de cómo se verá tu anuncio en el listado.",w:"+53 50000000",demo:1},
{sec:"cla",t:"Reparación de móviles a domicilio",cat:"Servicios",sub:"Reparaciones",prov:"La Habana",mun:"Cerro",cond:"Nuevo",p:10,d:"Ejemplo de cómo se verá tu anuncio en el listado.",w:"+53 50000000",demo:1},
{sec:"cla",t:"Bicicleta de montaña",cat:"Vehículos",sub:"Bicicletas",prov:"La Habana",mun:"Plaza de la Revolución",cond:"Usado",p:90,d:"Ejemplo de cómo se verá tu anuncio en el listado.",w:"+53 50000000",demo:1},
{sec:"cla",t:"Apartamento 2/4 en Vedado",cat:"Inmobiliaria",sub:"Apartamentos",prov:"La Habana",mun:"Plaza de la Revolución",cond:"Usado",p:35000,d:"Ejemplo de cómo se verá tu anuncio en el listado.",w:"+53 50000000",demo:1},
{sec:"cla",t:"Moto eléctrica con batería nueva",cat:"Vehículos",sub:"Motos y bicimotos",prov:"La Habana",mun:"Marianao",cond:"Usado",p:1250,d:"Ejemplo de cómo se verá tu anuncio en el listado.",w:"+53 50000000",demo:1},
{sec:"cla",t:"Juego de sala de madera",cat:"Hogar",sub:"Muebles",prov:"Matanzas",mun:"",cond:"Usado",p:450,d:"Ejemplo de cómo se verá tu anuncio en el listado.",w:"+53 50000000",demo:1}];

// ---- puente con la base de datos ----
function pedir(a,q){
var u=API+"?a="+a;
if(q)Object.keys(q).forEach(function(k){if(q[k])u+="&"+k+"="+encodeURIComponent(q[k])});
return fetch(u,{headers:{"Accept":"application/json"}}).then(function(r){return r.json()})}
function enviar(a,fd){
return fetch(API+"?a="+a,{method:"POST",body:fd}).then(function(r){return r.json()})}
// Traduce una fila de la base al formato que usan las tarjetas.
function fila(r){return {id:+r.id,sec:r.seccion,t:r.titulo,cat:r.categoria,sub:r.subcategoria,
 prov:r.provincia,mun:r.municipio,cond:r.estado,p:+r.precio,d:r.descripcion,
 w:r.whatsapp,mail:r.email,shop:r.tienda,imgs:r.fotos||[],pro:+r.destacado}}

// ---- mis anuncios, guardados en este navegador ----
function mios(){try{return JSON.parse(localStorage.getItem("ph_mios")||"[]")}catch(e){return[]}}
function anotarMio(o){var m=mios();m.unshift(o);localStorage.setItem("ph_mios",JSON.stringify(m.slice(0,60)))}

function opts(s,arr,first){s.textContent="";if(first)s.add(new Option(first,""));arr.forEach(function(x){s.add(new Option(x,x))})}
function cats(){return Object.keys(CAT)}
function provs(){return Object.keys(PROV)}

// ---- filtros de cada sección ----
function buildFilters(sec){
var f=$(SEC[sec].f);
var c=f.querySelector("[data-k=cat]"),s=f.querySelector("[data-k=sub]"),
p=f.querySelector("[data-k=prov]"),m=f.querySelector("[data-k=mun]"),e=f.querySelector("[data-k=cond]");
if(sec==="cla")opts(c,cats().filter(function(x){return x!=="Energía solar"}),"Todas las categorías");
else opts(c,CAT["Energía solar"],"Todo en energía solar");
opts(p,provs(),"Toda Cuba");
opts(m,[],"Todos los municipios");
opts(e,["Nuevo","Usado"],"Nuevo y usado");
c.onchange=function(){
 if(sec==="cla")opts(s,c.value?CAT[c.value]:[],c.value?"Toda la categoría":"Elige una categoría primero");
 render(sec)};
p.onchange=function(){opts(m,p.value?PROV[p.value]:[],"Todos los municipios");render(sec)};
[s,m,e].forEach(function(x){x.onchange=function(){render(sec)}});
var esp=null;
f.querySelector("[data-k=q]").oninput=function(){clearTimeout(esp);esp=setTimeout(function(){render(sec)},350)};
if(sec==="cla")opts(s,[],"Elige una categoría primero");else s.parentNode.hidden=true;
}

function card(a){
var d=el("article");d.className="card"+(a.pro?" pro":"");
if(a.imgs&&a.imgs.length){
 var fg=el("div");fg.className="gal";
 var main=el("img");main.className="cover";main.src=a.imgs[0];main.alt=a.t;main.loading="lazy";fg.append(main);
 if(a.imgs.length>1){var th=el("div");th.className="thumbs";
  a.imgs.forEach(function(src,k){var t=el("img");t.src=src;t.alt=a.t+" foto "+(k+1);t.loading="lazy";
   if(!k)t.className="on";
   t.onclick=function(){main.src=src;th.querySelectorAll("img").forEach(function(z){z.className=""});t.className="on"};th.append(t)});
  fg.append(th)}
 d.append(fg)}
else{var ph=el("div","Sin foto");ph.className="ph";d.append(ph)}
var p=el("div");p.className="pad";
if(a.pro){var b=el("span","Destacado");b.className="badge";p.append(b)}
if(a.demo){var bd=el("span","Ejemplo");bd.className="badge";p.append(bd)}
p.append(el("h3",a.t));
var pr=el("div",(+a.p).toLocaleString("es-ES")+" USD");pr.className="price";p.append(pr);
p.append(el("p",a.d));
var mt=el("div");mt.className="meta";
[[a.cond,"cond"],[a.sub||a.cat,"pill"],[a.prov+(a.mun?" · "+a.mun:""),"pill"]].forEach(function(x){
 if(!x[0])return;var s=el("span",x[0]);s.className=x[1]==="cond"?("pill "+(x[0]==="Nuevo"?"new":"used")):"pill";mt.append(s)});
if(a.shop){var sp=el("span",a.shop);sp.className="pill hot";mt.append(sp)}
p.append(mt);
var r=el("div");r.className="row";
if(a.w){var w=el("a","WhatsApp");w.className="btn btn-wa";w.href="https://wa.me/"+a.w.replace(/[^0-9]/g,"")+"?text="+encodeURIComponent("Hola, vi en Pregón Habana: "+a.t);w.target="_blank";w.rel="noopener";r.append(w)}
if(a.mail){var ml=el("a","Correo");ml.className="btn btn-o";ml.href="mailto:"+a.mail+"?subject="+encodeURIComponent(a.t);r.append(ml)}
if(a.shop){var tn=el("a","Ver en la tienda");tn.className="btn btn-p";tn.href=CONTACTO.tienda;tn.target="_blank";tn.rel="noopener";r.append(tn)}
if(a.id&&!a.demo){var dn=el("button","Denunciar");dn.className="btn btn-o";
 dn.onclick=function(){dn.disabled=true;dn.textContent="Enviando...";
  var fd=new FormData();fd.append("id",a.id);fd.append("motivo","Denunciado desde el listado");
  enviar("denunciar",fd).then(function(){dn.textContent="Denuncia enviada"})
  .catch(function(){dn.textContent="No se pudo enviar";dn.disabled=false})};
 r.append(dn)}
p.append(r);d.append(p);return d}

function pinta(sec,lista,aviso){
var l=$(SEC[sec].list);l.textContent="";
if(aviso){var av=el("p",aviso);av.className="warn";l.append(av)}
var n=0;
lista.forEach(function(a){l.append(card(a));n++;
 if(n===3){var m=el("div","ANUNCIO · rectángulo 336×280");m.className="ad box";l.append(m)}});
if(!n)l.append(el("p","No hay anuncios con esos filtros. Prueba a quitar alguno."));
var c=$("c"+sec);if(c)c.textContent=n;
if(window.phReveal)window.phReveal()}

function coincide(a,F){
if(F.q&&(a.t+" "+a.d).toLowerCase().indexOf(F.q)<0)return false;
if(a.sec==="cla"){if(F.cat&&a.cat!==F.cat)return false;if(F.sub&&a.sub!==F.sub)return false}
else{if(F.cat&&a.sub!==F.cat)return false}
if(F.prov&&a.prov!==F.prov)return false;if(F.mun&&a.mun!==F.mun)return false;
if(F.cond&&a.cond!==F.cond)return false;return true}

function render(sec){
var f=$(SEC[sec].f);
var F={q:(f.querySelector("[data-k=q]").value||"").toLowerCase().trim(),
 cat:f.querySelector("[data-k=cat]").value,sub:f.querySelector("[data-k=sub]").value,
 prov:f.querySelector("[data-k=prov]").value,mun:f.querySelector("[data-k=mun]").value,
 cond:f.querySelector("[data-k=cond]").value};
var pet={sec:sec,prov:F.prov,mun:F.mun,cond:F.cond,q:F.q};
if(sec==="cla"){pet.cat=F.cat;pet.sub=F.sub}else{pet.sub=F.cat}
pedir("anuncios",pet).then(function(j){
 var reales=(j&&j.ok&&j.anuncios?j.anuncios:[]).map(fila);
 if(reales.length)return pinta(sec,reales);
 if(sec==="cla"){
  var dem=MUESTRA.filter(function(a){return coincide(a,F)});
  if(dem.length)return pinta(sec,dem,"Todavía no hay anuncios publicados. Esto es un ejemplo de cómo se verán.")}
 pinta(sec,[])})
.catch(function(){pinta(sec,[],"No se pudieron cargar los anuncios. Recarga la página en un momento.")})}

// ---- rejilla de categorías ----
function catGrid(){
var g=$("catgrid");
cats().filter(function(c){return c!=="Energía solar"}).forEach(function(c){
var b=el("button");b.className="cat";b.type="button";
b.append(el("span",ICO[c]),el("strong",c),el("small",CAT[c].length+" subcategorías"));
b.onclick=function(){var f=$("fcla");f.querySelector("[data-k=cat]").value=c;
 f.querySelector("[data-k=cat]").onchange();$("list").scrollIntoView({block:"start",behavior:"smooth"})};
g.append(b)});
var s=el("button");s.className="cat sun";s.type="button";
s.append(el("span",ICO["Energía solar"]),el("strong","Energía solar"),el("small","sección propia"));
s.onclick=function(){show("sol")};g.append(s)}

// ---- publicar ----
function buildPub(){
opts($("pcat"),cats(),"Elige una categoría");
opts($("psub"),[],"Elige una categoría primero");
opts($("pprov"),provs(),"Elige una provincia");
opts($("pmun"),[],"Municipio (si aplica)");
$("pcat").onchange=function(){opts($("psub"),CAT[$("pcat").value]||[],"Elige una subcategoría")};
$("pprov").onchange=function(){opts($("pmun"),PROV[$("pprov").value]||[],"Municipio (si aplica)")};
$("pimg").onchange=function(){
 var n=$("pimg").files.length;
 $("pimgmsg").textContent=n>3?"Solo se publican las 3 primeras fotos.":(n?n+" foto"+(n>1?"s":"")+" seleccionada"+(n>1?"s":""):"")};
$("f").onsubmit=function(ev){ev.preventDefault();
var f=ev.target,btn=f.querySelector("button"),msg=$("msg");
var fd=new FormData();
fd.append("titulo",f.t.value);fd.append("categoria",f.cat.value);fd.append("subcategoria",f.sub.value);
fd.append("provincia",f.prov.value);fd.append("municipio",f.mun.value);fd.append("estado",f.cond.value);
fd.append("precio",f.p.value);fd.append("descripcion",f.d.value);fd.append("whatsapp",f.w.value);
if(me)fd.append("usuario",me);
[].slice.call(f.img.files,0,3).forEach(function(file){fd.append("fotos[]",file)});
btn.disabled=true;var antes=btn.textContent;btn.textContent="Publicando...";
msg.className="";msg.textContent="Subiendo el anuncio y las fotos...";
enviar("publicar",fd).then(function(j){
 btn.disabled=false;btn.textContent=antes;
 if(!j||!j.ok){msg.className="warn";msg.textContent=(j&&j.error)||"No se pudo publicar. Inténtalo otra vez.";return}
 var sec=f.cat.value==="Energía solar"?"sol":"cla";
 anotarMio({id:j.id,token:j.token,t:f.t.value,cat:f.cat.value,prov:f.prov.value,sec:sec,situacion:j.situacion});
 f.reset();$("pimgmsg").textContent="";
 opts($("psub"),[],"Elige una categoría primero");opts($("pmun"),[],"Municipio (si aplica)");
 msg.className="";
 if(j.situacion==="pendiente"){
  msg.textContent="Anuncio recibido. Lo revisamos y se publica en cuanto lo aprobemos. Puedes seguirlo en Mi cuenta.";
  show("acc")}
 else{msg.textContent="Anuncio publicado.";show(sec);render(sec)}
 window.scrollTo({top:0,behavior:"smooth"})})
.catch(function(){btn.disabled=false;btn.textContent=antes;
 msg.className="warn";msg.textContent="No hubo conexión con el servidor. Inténtalo otra vez."})}}

// ---- pagos con PayPal ----
var PAGO=null, SDK=null;
function pagoConfig(){
if(PAGO)return Promise.resolve(PAGO);
return pedir("pago-config").then(function(j){PAGO=j||{};return PAGO}).catch(function(){PAGO={activo:false};return PAGO})}

function cargarSDK(cid){
if(SDK)return SDK;
SDK=new Promise(function(ok,mal){
 var s=document.createElement("script");
 s.src="https://www.paypal.com/sdk/js?client-id="+encodeURIComponent(cid)+"&currency=USD&intent=capture";
 s.onload=function(){ok(window.paypal)};
 s.onerror=function(){mal(new Error("No se pudo cargar PayPal"))};
 document.head.append(s)});
return SDK}

// Pinta el botón de PayPal dentro de "caja" para el concepto indicado.
function montarPago(caja,concepto,extra,hecho){
caja.textContent="";
var aviso=el("div");aviso.className="pagomsg";caja.append(aviso);
pagoConfig().then(function(c){
 if(!c.activo){aviso.textContent="Los pagos todavía no están activados en este sitio.";return}
 aviso.textContent="Abriendo PayPal...";
 return cargarSDK(c.client_id).then(function(pp){
  aviso.textContent="";
  var hueco=el("div");caja.append(hueco);
  pp.Buttons({
   style:{layout:"vertical",height:42,label:"pay"},
   createOrder:function(){
    var fd=new FormData();fd.append("concepto",concepto);
    Object.keys(extra||{}).forEach(function(k){fd.append(k,extra[k])});
    return enviar("crear-orden",fd).then(function(j){
     if(!j||!j.ok)throw new Error((j&&j.error)||"No se pudo iniciar el pago");
     return j.orden})},
   onApprove:function(d){
    aviso.textContent="Confirmando el pago...";
    var fd=new FormData();fd.append("orden",d.orderID);fd.append("concepto",concepto);
    Object.keys(extra||{}).forEach(function(k){fd.append(k,extra[k])});
    return enviar("capturar-orden",fd).then(function(j){
     if(j&&j.ok){caja.textContent="";
      var cuanto=(j.dias||1)===1?"24 horas":((j.dias)+" días");
      var ok=el("p",concepto==="destacado"
       ?"Pago recibido. Tu anuncio ya aparece destacado durante "+cuanto+"."
       :"Pago recibido. Te escribimos enseguida para colocar tu anuncio.");
      ok.className="pagook";caja.append(ok);if(hecho)hecho()}
     else{aviso.textContent=(j&&j.error)||"El pago no se pudo confirmar."}})},
   onCancel:function(){aviso.textContent="Pago cancelado. No se ha cobrado nada."},
   onError:function(){aviso.textContent="PayPal dio un error. No se ha cobrado nada."}
  }).render(hueco)})})
.catch(function(){aviso.textContent="No se pudo abrir PayPal. Inténtalo más tarde."})}

function bloquePublicidad(){
var d=el("div");d.className="mine promo";
d.append(el("h3","Espacio publicitario · 3 USD"));
d.append(el("p","Tu banner en el espacio prioritario de la portada durante 24 horas. Al pagar te escribimos para pedirte la imagen y el enlace."));
var caja=el("div");
var b=el("button","Contratar por 3 USD");b.className="btn btn-p";
b.onclick=function(){b.remove();montarPago(caja,"publicidad",{})};
d.append(b,caja);return d}

// ---- cuenta ----
var me=null;
function drawMine(){
var m=$("mine");m.textContent="";
var lista=mios();
if(me){var h=el("div");h.style.cssText="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:14px;flex-wrap:wrap";
 var out=el("button","Salir");out.className="btn btn-o";
 out.onclick=function(){me=null;$("reflink").value="https://pregonhabana.com/?r=invitado";drawMine()};
 h.append(el("h3","Hola, "+me),out);m.append(h)}
if(!lista.length){m.append(el("p","Aún no has publicado nada desde este teléfono u ordenador. Los anuncios que publiques aparecerán aquí para renovarlos."));
 m.append(bloquePublicidad());return}
m.append(el("h3","Tus anuncios ("+lista.length+")"));
lista.forEach(function(a){
var d=el("div");d.className="mine";
var est=a.situacion==="pendiente"?"En revisión":"Publicado";
var rn=el("button","Renovar");rn.className="btn btn-p";
rn.onclick=function(){rn.disabled=true;rn.textContent="Renovando...";
 var fd=new FormData();fd.append("id",a.id);fd.append("token",a.token);
 enviar("renovar",fd).then(function(j){
  if(j&&j.ok){rn.textContent="Renovado · quedan "+j.restantes+" hoy";render(a.sec)}
  else{rn.textContent=(j&&j.error)||"No se pudo renovar"}})
 .catch(function(){rn.textContent="Sin conexión";rn.disabled=false})};
var bo=el("button","Eliminar");bo.className="btn btn-o";
bo.onclick=function(){if(!confirm("¿Eliminar este anuncio? No se puede deshacer."))return;
 bo.disabled=true;bo.textContent="Eliminando...";
 var fd=new FormData();fd.append("id",a.id);fd.append("token",a.token);
 enviar("eliminar",fd).then(function(j){
  if(j&&j.ok){localStorage.setItem("ph_mios",JSON.stringify(mios().filter(function(x){return x.id!==a.id})));
   render(a.sec);drawMine()}
  else{bo.textContent=(j&&j.error)||"No se pudo eliminar"}})
 .catch(function(){bo.textContent="Sin conexión";bo.disabled=false})};
var row=el("div");row.style.cssText="display:flex;gap:8px;flex-wrap:wrap";row.append(rn,bo);
var caja=el("div");caja.className="pagocaja";
var ds=el("button","Destacar por 1 USD");ds.className="btn btn-a";
ds.onclick=function(){ds.remove();montarPago(caja,"destacado",{anuncio_id:a.id,token:a.token},function(){render(a.sec)})};
row.append(ds);
d.append(el("strong",a.t),el("small",a.cat+" · "+a.prov+" · "+est),row,caja);m.append(d)});
m.append(bloquePublicidad())}

$("login").onsubmit=function(e){e.preventDefault();
me=$("user").value.trim()||null;$("user").value="";
if(me)$("reflink").value="https://pregonhabana.com/?r="+encodeURIComponent(me.toLowerCase().replace(/\s+/g,"-"));
drawMine()};
$("copy").onclick=function(){var i=$("reflink");i.select();
try{navigator.clipboard.writeText(i.value);$("copy").textContent="Copiado"}catch(e){$("copy").textContent="Copia a mano"}
setTimeout(function(){$("copy").textContent="Copiar"},1800)};

// ---- navegación ----
var V=["cla","sol","cont","pub","acc","rules"];
function show(v){V.forEach(function(i){$(i).hidden=i!==v});
document.querySelectorAll(".tabs button").forEach(function(b){
 if(b.dataset.v===v)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current")});
if(v==="acc")drawMine();
io2();setTimeout(function(){document.querySelectorAll("#"+v+" .rv:not(.in)").forEach(function(x){x.classList.add("in")})},1200)}
window.phShow=show;
document.querySelectorAll("[data-v]").forEach(function(b){
 b.onclick=function(e){e.preventDefault();show(b.dataset.v);window.scrollTo({top:0,behavior:"smooth"})}});
$("sf").onsubmit=function(e){e.preventDefault();
 $("fcla").querySelector("[data-k=q]").value=$("q").value;show("cla");render("cla");
 $("list").scrollIntoView({block:"start",behavior:"smooth"})};

var obs=new IntersectionObserver(function(es){es.forEach(function(e){
 if(e.isIntersecting){e.target.classList.add("in");obs.unobserve(e.target)}})},{threshold:.08,rootMargin:"0px 0px -5%"});
function io2(){document.querySelectorAll(".rv:not(.in)").forEach(function(x){obs.observe(x)})}
window.phReveal=io2;

buildFilters("cla");buildFilters("sol");catGrid();buildPub();
render("cla");render("sol");io2();
setTimeout(function(){document.querySelectorAll(".rv:not(.in)").forEach(function(x){x.classList.add("in")})},2200);
})();
