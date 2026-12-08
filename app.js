(function(){
var $=function(i){return document.getElementById(i)},
el=function(n,x){var e=document.createElement(n);if(x!=null)e.textContent=x;return e};
var SEC={cla:{list:"list",f:"fcla"},sol:{list:"slist",f:"fsol"}};
var ads=[
{sec:"sol",t:"Kit solar 6 kW + batería 15 kWh con 8 paneles",cat:"Energía solar",sub:"Kits solares",prov:"La Habana",mun:"Cerro",cond:"Nuevo",p:4150,
 imgs:["img/kit8.jpg"],d:"Inversor híbrido Infinisolar de 6 kW, batería LiFePO4 de 15 kWh y 8 paneles de 620 W. Incluye accesorios y protecciones. Entrega en La Habana.",
 w:CONTACTO.wa,mail:CONTACTO.mail,shop:"Yuplen",pro:1},
{sec:"sol",t:"Kit solar 6 kW + batería 15 kWh con 4 paneles",cat:"Energía solar",sub:"Kits solares",prov:"La Habana",mun:"Cerro",cond:"Nuevo",p:3690,
 imgs:["img/kit4.jpg"],d:"La versión más económica del kit todo en uno, con 4 paneles de 620 W. Incluye accesorios y protecciones.",
 w:CONTACTO.wa,mail:CONTACTO.mail,shop:"Yuplen",pro:1},
{sec:"sol",t:"Panel solar Ronma Skymax 620 W bifacial",cat:"Energía solar",sub:"Paneles",prov:"La Habana",mun:"Cerro",cond:"Nuevo",p:140,
 imgs:["img/panel.jpg"],d:"N-TOPCon bifacial monocristalino, 23 % de eficiencia, 132 celdas, 2382 × 1134 mm y 33 kg. Precio por panel.",
 w:CONTACTO.wa,mail:CONTACTO.mail,shop:"Yuplen",pro:1},
{sec:"sol",t:"Kit 6 kW con 8 paneles, instalación incluida",cat:"Energía solar",sub:"Instalación y servicio técnico",prov:"La Habana",mun:"Cerro",cond:"Nuevo",p:6200,
 imgs:["img/prod/kit8-instalado.jpg"],d:"El kit completo montado en tu casa por nuestro equipo: estructura, cableado, protecciones y puesta en marcha el mismo día.",
 w:CONTACTO.wa,mail:CONTACTO.mail,shop:"Yuplen",pro:1},
{sec:"sol",t:"Kit 6 kW con 4 paneles, instalación incluida",cat:"Energía solar",sub:"Instalación y servicio técnico",prov:"La Habana",mun:"Cerro",cond:"Nuevo",p:5300,
 imgs:["img/prod/kit4-instalado.jpg"],d:"Kit todo en uno con 4 paneles, instalado y funcionando. Incluye accesorios y protecciones.",
 w:CONTACTO.wa,mail:CONTACTO.mail,shop:"Yuplen",pro:1},
{sec:"cla",t:"Refrigerador Haier 11 pies (ejemplo)",cat:"Electrodomésticos",sub:"Refrigeración",prov:"La Habana",mun:"Playa",cond:"Usado",p:320,d:"Anuncio de muestra para ver cómo se ve el listado.",w:"+53 50000000"},
{sec:"cla",t:"Reparación de móviles a domicilio (ejemplo)",cat:"Servicios",sub:"Reparaciones",prov:"La Habana",mun:"Cerro",cond:"Nuevo",p:10,d:"Anuncio de muestra.",w:"+53 50000000"},
{sec:"cla",t:"Bicicleta de montaña (ejemplo)",cat:"Vehículos",sub:"Bicicletas",prov:"La Habana",mun:"Plaza de la Revolución",cond:"Usado",p:90,d:"Anuncio de muestra.",w:"+53 50000000"},
{sec:"cla",t:"Apartamento 2/4 en Vedado (ejemplo)",cat:"Inmobiliaria",sub:"Apartamentos",prov:"La Habana",mun:"Plaza de la Revolución",cond:"Usado",p:35000,d:"Anuncio de muestra.",w:"+53 50000000"},
{sec:"cla",t:"Moto eléctrica con batería nueva (ejemplo)",cat:"Vehículos",sub:"Motos y bicimotos",prov:"La Habana",mun:"Marianao",cond:"Usado",p:1250,d:"Anuncio de muestra.",w:"+53 50000000"},
{sec:"cla",t:"Juego de sala de madera (ejemplo)",cat:"Hogar",sub:"Muebles",prov:"Matanzas",mun:"",cond:"Usado",p:450,d:"Anuncio de muestra.",w:"+53 50000000"},
{sec:"cla",t:"Clases de inglés en línea (ejemplo)",cat:"Servicios",sub:"Clases y cursos",prov:"Santiago de Cuba",mun:"",cond:"Nuevo",p:15,d:"Anuncio de muestra.",w:"+53 50000000"}];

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
f.querySelector("[data-k=q]").oninput=function(){render(sec)};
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
var dn=el("button","Denunciar");dn.className="btn btn-o";dn.onclick=function(){dn.textContent="Denuncia enviada";dn.disabled=true};
r.append(dn);p.append(r);d.append(p);return d}

function render(sec){
var f=$(SEC[sec].f),l=$(SEC[sec].list),n=0;
var q=(f.querySelector("[data-k=q]").value||"").toLowerCase(),
C=f.querySelector("[data-k=cat]").value,S=f.querySelector("[data-k=sub]").value,
P=f.querySelector("[data-k=prov]").value,M=f.querySelector("[data-k=mun]").value,E=f.querySelector("[data-k=cond]").value;
l.textContent="";
ads.filter(function(a){return a.sec===sec})
.filter(function(a){
 if(q&&(a.t+" "+a.d).toLowerCase().indexOf(q)<0)return false;
 if(sec==="cla"){if(C&&a.cat!==C)return false;if(S&&a.sub!==S)return false}
 else{if(C&&a.sub!==C)return false}
 if(P&&a.prov!==P)return false;if(M&&a.mun!==M)return false;
 if(E&&a.cond!==E)return false;return true})
.sort(function(x,y){return (y.pro||0)-(x.pro||0)})
.forEach(function(a){l.append(card(a));n++;
 if(n===3){var m=el("div","ANUNCIO · rectángulo 336×280");m.className="ad box";l.append(m)}});
if(!n)l.append(el("p","No hay anuncios con esos filtros. Prueba a quitar alguno."));
var c=$("c"+sec);if(c)c.textContent=ads.filter(function(a){return a.sec===sec}).length}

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
var f=ev.target,files=[].slice.call(f.img.files,0,3),imgs=[],done=0;
var a={sec:f.cat.value==="Energía solar"?"sol":"cla",t:f.t.value,cat:f.cat.value,sub:f.sub.value,
 prov:f.prov.value,mun:f.mun.value,cond:f.cond.value,p:f.p.value,d:f.d.value,w:f.w.value,
 owner:me,used:0,day:today(),imgs:imgs};
function finish(){ads.unshift(a);f.reset();$("pimgmsg").textContent="";
 opts($("psub"),[],"Elige una categoría primero");opts($("pmun"),[],"Municipio (si aplica)");
 show(a.sec);render(a.sec);window.scrollTo({top:0})}
if(!files.length)return finish();
files.forEach(function(file){var r=new FileReader();
 r.onload=function(){imgs.push(r.result);if(++done===files.length)finish()};
 r.onerror=function(){if(++done===files.length)finish()};r.readAsDataURL(file)})}}

// ---- cuenta ----
var pts=25,me=null;
function today(){return new Date().toDateString()}
function drawMine(){
var m=$("mine");m.textContent="";if(!me)return;
var h=el("div");h.style.cssText="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:14px;flex-wrap:wrap";
var out=el("button","Salir");out.className="btn btn-o";
out.onclick=function(){me=null;$("reflink").value="https://pregonhabana.com/?r=invitado";drawMine()};
h.append(el("h3","Anuncios de "+me),out);m.append(h);
var own=ads.filter(function(a){return a.owner===me});
if(!own.length)m.append(el("p","Aún no tienes anuncios. Publica uno con la sesión iniciada."));
own.forEach(function(a){
if(a.day!==today()){a.day=today();a.used=0}
var d=el("div");d.className="mine";
var rn=el("button","Renovar ("+(3-a.used)+" hoy)");rn.className="btn btn-p";rn.disabled=a.used>=3;
rn.onclick=function(){if(a.day!==today()){a.day=today();a.used=0}
 if(a.used<3){a.used++;ads.splice(ads.indexOf(a),1);ads.unshift(a);render(a.sec)}drawMine()};
var x=el("button","Eliminar");x.className="btn btn-o";
x.onclick=function(){ads.splice(ads.indexOf(a),1);render(a.sec);drawMine()};
var row=el("div");row.style.cssText="display:flex;gap:8px;flex-wrap:wrap";row.append(rn,x);
d.append(el("strong",a.t),el("small",a.cat+" · "+a.prov),row);m.append(d)})}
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
