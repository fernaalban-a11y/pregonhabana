(function(){
var $=function(i){return document.getElementById(i)},
el=function(n,x){var e=document.createElement(n);if(x!=null)e.textContent=x;return e};
var C=["Compraventa","Autos y motos","Vivienda","Celulares","Electrodomésticos","Servicios","Empleo"],
M=["Plaza","Centro Habana","Habana Vieja","Playa","Cerro","Diez de Octubre","Marianao","Habana del Este","Otro"];
var PDL={w:"+53 63716872",mail:"portaldelourdescerro@gmail.com",owner:"portaldelourdes"};
var ads=[
{t:"Kit solar 6 kW + batería 15 kWh con 8 paneles",c:"Electrodomésticos",m:"Cerro",p:4150,img:"img/kit8.jpg",
 d:"Inversor híbrido Infinisolar de 6 kW, batería LiFePO4 de 15 kWh y 8 paneles de 620 W. Incluye accesorios y protecciones. Entrega en La Habana.",
 w:PDL.w,mail:PDL.mail,shop:"Portal de Lourdes",owner:PDL.owner},
{t:"Kit solar 6 kW + batería 15 kWh con 4 paneles",c:"Electrodomésticos",m:"Cerro",p:3690,img:"img/kit4.jpg",
 d:"La versión más económica del kit todo en uno, con 4 paneles de 620 W. Incluye accesorios y protecciones.",
 w:PDL.w,mail:PDL.mail,shop:"Portal de Lourdes",owner:PDL.owner},
{t:"Panel solar Ronma Skymax 620 W",c:"Electrodomésticos",m:"Cerro",p:140,img:"img/panel.jpg",
 d:"N-TOPCon bifacial monocristalino, 23 % de eficiencia, 132 celdas, 2382 × 1134 mm y 33 kg. Precio por panel.",
 w:PDL.w,mail:PDL.mail,shop:"Portal de Lourdes",owner:PDL.owner},
{t:"Refrigerador Haier 11 pies (ejemplo)",c:"Electrodomésticos",m:"Playa",p:320,d:"Anuncio de muestra para ver cómo se ve el listado.",w:"+53 50000000"},
{t:"Reparación de móviles a domicilio (ejemplo)",c:"Servicios",m:"Cerro",p:10,d:"Anuncio de muestra.",w:"+53 50000000"},
{t:"Bicicleta de montaña (ejemplo)",c:"Compraventa",m:"Plaza",p:90,d:"Anuncio de muestra.",w:"+53 50000000"},
{t:"Apartamento 2/4 en Vedado (ejemplo)",c:"Vivienda",m:"Plaza",p:35000,d:"Anuncio de muestra.",w:"+53 50000000"},
{t:"Moto eléctrica con batería nueva (ejemplo)",c:"Autos y motos",m:"Marianao",p:1250,d:"Anuncio de muestra.",w:"+53 50000000"}];
var PR=[
{f:"img/prod/kit8-instalado.jpg",t:"Kit solar 6 kW · 8 paneles · instalado",p:"6 200",a:"6 250",u:"con instalación",
 li:["Inversor híbrido Infinisolar de 6 kW","Batería LiFePO4 de 15 kWh","8 paneles de 620 W","Accesorios, protecciones e instalación"],d:"50"},
{f:"img/prod/kit4-instalado.jpg",t:"Kit solar 6 kW · 4 paneles · instalado",p:"5 300",a:"5 350",u:"con instalación",
 li:["Inversor híbrido Infinisolar de 6 kW","Batería LiFePO4 de 15 kWh","4 paneles de 620 W","Accesorios, protecciones e instalación"],d:"50"},
{f:"img/prod/kit8.jpg",t:"Kit solar 6 kW · 8 paneles",p:"4 150",a:"4 200",u:"kit completo",
 li:["Inversor híbrido Infinisolar de 6 kW","Batería LiFePO4 de 15 kWh","8 paneles de 620 W","Incluye accesorios y protecciones"],d:"50"},
{f:"img/prod/kit4.jpg",t:"Kit solar 6 kW · 4 paneles",p:"3 690",a:"3 740",u:"kit completo",
 li:["Inversor híbrido Infinisolar de 6 kW","Batería LiFePO4 de 15 kWh","4 paneles de 620 W","Incluye accesorios y protecciones"],d:"50"},
{f:"img/prod/panel.jpg",t:"Panel solar Ronma Skymax 620 W",p:"140",a:"145",u:"por panel",
 li:["N-TOPCon bifacial monocristalino","23 % de eficiencia · 132 celdas","2382 × 1134 mm · 33 kg"],d:"5"}];
function fill(s,a,first){if(first)s.add(new Option(first,""));a.forEach(function(x){s.add(new Option(x,x))})}
fill($("fc"),C,"Todas las categorías");fill($("fm"),M,"Todos los municipios");fill($("pc"),C);fill($("pm"),M);
C.slice(0,5).forEach(function(c){var b=el("button",c);b.type="button";b.onclick=function(){$("fc").value=c;$("q2").value=$("q").value="";render();$("list").scrollIntoView({block:"start"})};$("qk").append(b)});
function mid(){var m=el("div","ANUNCIO · rectángulo 336×280");m.className="ad box";return m}
function download(a){$("pop").hidden=false;$("close").focus();
$("dl").textContent="Preparando la descarga de la ficha. En esta vista previa el navegador puede bloquearla.";
var u=URL.createObjectURL(new Blob([a.t+"\n"+a.p+" USD\n"+a.d+"\n"+a.c+" · "+a.m+(a.w?"\nWhatsApp: "+a.w:"")],{type:"text/plain"}));
var k=el("a");k.href=u;k.download="anuncio.txt";k.click()}
$("close").onclick=function(){$("pop").hidden=true};
function render(){
var q=($("q2").value||"").toLowerCase(),l=$("list"),n=0;l.textContent="";
ads.filter(function(a){return (a.t+a.d).toLowerCase().indexOf(q)>=0&&(!$("fc").value||a.c===$("fc").value)&&(!$("fm").value||a.m===$("fm").value)})
.forEach(function(a){
var d=el("article");d.className="card";
if(a.img){var i=el("img");i.className="cover";i.src=a.img;i.alt=a.t;d.append(i)}else{var ph=el("div","Sin foto");ph.className="ph";d.append(ph)}
var p=el("div");p.className="pad";
p.append(el("h3",a.t));
if(a.shop){var sp=el("span",a.shop);sp.className="pill hot";var sr=el("div");sr.className="meta";sr.append(sp);p.append(sr)}
var pr=el("div",(+a.p).toLocaleString("es-ES")+" USD");pr.className="price";p.append(pr);
p.append(el("p",a.d));
var mt=el("div");mt.className="meta";var c1=el("span",a.c);c1.className="pill";var c2=el("span",a.m);c2.className="pill";mt.append(c1,c2);p.append(mt);
if(a.w){var w=el("a","WhatsApp "+a.w);w.className="btn btn-wa";w.href="https://wa.me/"+a.w.replace(/[^0-9]/g,"");w.target="_blank";w.rel="noopener";
var r0=el("div");r0.className="row";r0.append(w);
if(a.mail){var ml=el("a","Correo");ml.className="btn btn-o";ml.href="mailto:"+a.mail+"?subject="+encodeURIComponent(a.t);r0.append(ml)}
p.append(r0)}
var r=el("div");r.className="row";
var g=el("button","Descargar ficha");g.className="btn btn-o";g.onclick=function(){download(a)};
var b=el("button","Denunciar");b.className="btn btn-o";b.onclick=function(){b.textContent="Denuncia simulada";b.disabled=true};
r.append(g,b);p.append(r);d.append(p);l.append(d);
if(++n===3)l.append(mid())});
if(!n)l.append(el("p","No hay anuncios con esos filtros."));
$("mc").textContent=ads.length}
["q2","fc","fm"].forEach(function(i){$(i).oninput=render});
$("sf").onsubmit=function(e){e.preventDefault();$("q2").value=$("q").value;render();$("list").scrollIntoView({block:"start"})};
PR.forEach(function(p){
var a=el("article");a.className="prod";
var fg=el("figure");var i=el("img");i.src=p.f;i.alt="Flyer de "+p.t;i.loading="lazy";
var o=el("span","−"+p.d+" USD");o.className="off";fg.append(i,o);
var pad=el("div");pad.className="pad";
pad.append(el("h3",p.t));
var ul=el("ul");p.li.forEach(function(x){ul.append(el("li",x))});pad.append(ul);
var pb=el("div");pb.className="priceblock";
pb.append(el("b",p.p+" USD"),el("s",p.a+" USD"),el("span",p.u));pad.append(pb);
var w=el("a","Preguntar por WhatsApp");w.className="btn btn-wa";
w.href="https://wa.me/34747004055?text="+encodeURIComponent("Hola, me interesa: "+p.t);
w.target="_blank";w.rel="noopener";pad.append(w);
pad.append(el("small","Solaria Caribe · +34 747 004 055 · hola@solariacaribe.com"));
a.append(fg,pad);$("prods").append(a)});
var pts=25,flyers=[],me=null;
function today(){return new Date().toDateString()}
function drawF(){
var adm=$("isadm").checked,now=Date.now(),g=$("flyers");g.textContent="";
var live=flyers.filter(function(f){return f.ok&&(!f.end||f.end>now)}).sort(function(x,y){return y.prio-x.prio});
live.forEach(function(f){
var d=el("article");d.className="fl";
var i=el("img");i.src=f.img;i.alt=f.t;
d.append(i,el("h4",f.t),el("small","WhatsApp: "+f.c),el("br"),
el("small",(f.prio?"Prioritario · ":"Destacado · ")+(f.end?"hasta "+new Date(f.end).toLocaleString("es-ES"):"publicado por el administrador")));
if(adm){var x=el("button","Retirar");x.className="btn btn-o";x.style.marginTop="8px";
x.onclick=function(){flyers.splice(flyers.indexOf(f),1);drawF()};d.append(x)}
g.append(d)});
for(var k=live.length;k<3;k++)  {var e2=el("div","Espacio libre para tu flyer");e2.className="free";g.append(e2)}
$("bal").textContent="Saldo de ejemplo: "+pts+" puntos. También puedes pagar 1 USD por destacar un anuncio, o 3 USD por el espacio prioritario. Todo pasa por aprobación.";
var q=$("queue");q.textContent="";
if(adm)flyers.filter(function(f){return !f.ok}).forEach(function(f){
var d=el("div");d.className="fl";d.style.marginTop="12px";
var i=el("img");i.src=f.img;i.alt=f.t;i.style.maxWidth="150px";
var y=el("button","Aprobar");y.className="btn btn-p";
y.onclick=function(){f.ok=true;f.end=Date.now()+f.h*36e5;drawF()};
var n=el("button","Rechazar y devolver puntos");n.className="btn btn-o";
n.onclick=function(){pts+=f.cost;flyers.splice(flyers.indexOf(f),1);drawF()};
d.append(el("h4","Pendiente: "+f.t),i,y,n);q.append(d)})}
$("isadm").onchange=function(){var on=$("isadm").checked,o=document.querySelector(".adm");
o.hidden=o.disabled=!on;$("ff").plan.value=on?"adm":"10";drawF()};
$("ff").onsubmit=function(e){e.preventDefault();
var f=e.target,v=f.plan.value,adm=v==="adm"&&$("isadm").checked,pay=v.charAt(0)==="p",
cost=(adm||pay)?0:+v,file=f.img.files[0],t=f.t.value,c=f.c.value;
if(cost>pts){$("fmsg").textContent="No tienes puntos suficientes. Puedes pagar 1 USD por destacarlo.";return}
if(!file||!/^image\//.test(file.type)){$("fmsg").textContent="El archivo debe ser una imagen.";return}
pts-=cost;var r=new FileReader();
r.onerror=function(){pts+=cost;$("fmsg").textContent="No se pudo leer la imagen.";drawF()};
r.onload=function(){flyers.unshift({t:t,c:c,img:r.result,cost:cost,ok:adm,prio:(cost===50||v==="p3")?1:0,h:cost===25?72:24,end:0,paid:pay?v:""});
$("fmsg").textContent=adm?"Publicado en la vitrina.":(pay?"Listo. En el sitio real aquí se abriría el pago de "+(v==="p1"?"1":"3")+" USD y después pasaría a aprobación.":"Enviado. Queda pendiente de aprobación.");
f.reset();if(adm)f.plan.value="adm";drawF()};
r.readAsDataURL(file)};
function drawMine(){
var m=$("mine");m.textContent="";if(!me)return;
var h=el("div");h.style.cssText="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:14px;flex-wrap:wrap";
var out=el("button","Salir");out.className="btn btn-o";out.onclick=function(){me=null;$("reflink").value="https://pregonhabana.com/?r=invitado";drawMine()};
h.append(el("h3","Anuncios de "+me),out);m.append(h);
var own=ads.filter(function(a){return a.owner===me});
if(!own.length)m.append(el("p","Aún no tienes anuncios. Publica uno con la sesión iniciada."));
own.forEach(function(a){
if(a.day!==today()){a.day=today();a.used=0}
var d=el("div");d.className="mine";
var rn=el("button","Renovar ("+(3-a.used)+" hoy)");rn.className="btn btn-p";rn.disabled=a.used>=3;
rn.onclick=function(){if(a.day!==today()){a.day=today();a.used=0}
if(a.used<3){a.used++;ads.splice(ads.indexOf(a),1);ads.unshift(a);render()}drawMine()};
var lb=el("label","Precio (USD)");lb.htmlFor="pr-"+ads.indexOf(a);
var ed=el("input");ed.type="number";ed.min=0;ed.step="0.01";ed.value=a.p;ed.id=lb.htmlFor;
ed.onchange=function(){if(ed.value!==""&&+ed.value>=0){a.p=ed.value;render()}};
var x=el("button","Eliminar");x.className="btn btn-o";
x.onclick=function(){ads.splice(ads.indexOf(a),1);render();drawMine()};
var row=el("div");row.style.cssText="display:flex;gap:8px;flex-wrap:wrap";row.append(rn,x);
d.append(el("strong",a.t),lb,ed,row);m.append(d)});}
$("login").onsubmit=function(e){e.preventDefault();
me=$("user").value.trim()||null;$("user").value="";
if(me)$("reflink").value="https://pregonhabana.com/?r="+encodeURIComponent(me.toLowerCase().replace(/\s+/g,"-"));
drawMine()};
$("copy").onclick=function(){var i=$("reflink");i.select();
try{navigator.clipboard.writeText(i.value);$("copy").textContent="Copiado"}catch(e){$("copy").textContent="Copia a mano"}
setTimeout(function(){$("copy").textContent="Copiar"},1800)};
$("f").onsubmit=function(e){e.preventDefault();
var f=e.target,a={},fd=new FormData(f);fd.forEach(function(v,k){a[k]=v});
var file=f.img.files[0];
function done(img){a.img=img;a.owner=me;a.used=0;a.day=today();ads.unshift(a);
f.reset();$("q2").value="";$("fc").value="";$("fm").value="";render();show("ads");window.scrollTo({top:0})}
if(file){var r=new FileReader();r.onload=function(){done(r.result)};
r.onerror=function(){$("msg").textContent="No se pudo leer la foto."};r.readAsDataURL(file)}else done(null)};
var V=["ads","shop","cont","pub","acc","rules"];
function show(v){V.forEach(function(i){$(i).hidden=i!==v});
document.querySelectorAll(".tabs button").forEach(function(b){
if(b.dataset.v===v)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current")});
if(v==="acc")drawMine();
io2();setTimeout(function(){document.querySelectorAll("#"+v+" .rv:not(.in)").forEach(function(x){x.classList.add("in")})},1400);}
document.querySelectorAll("[data-v]").forEach(function(b){b.onclick=function(e){e.preventDefault();show(b.dataset.v);window.scrollTo({top:0,behavior:"smooth"})}});
document.querySelectorAll("[data-go=solaria]").forEach(function(b){b.onclick=function(){$("solaria").click()}});
$("pv").onclick=function(){var p=document.body.classList.toggle("pausa");
$("pv").textContent=p?"▶ Reanudar los clips":"⏸ Pausar los clips";$("pv").setAttribute("aria-pressed",p)};
if(matchMedia("(prefers-reduced-motion:reduce)").matches){document.body.classList.add("pausa");
$("pv").textContent="▶ Reanudar los clips";$("pv").setAttribute("aria-pressed","true")}
var obs=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");obs.unobserve(e.target)}})},{threshold:.08,rootMargin:"0px 0px -5%"});
function io2(){document.querySelectorAll(".rv:not(.in)").forEach(function(x){obs.observe(x)})}
render();drawF();io2();
setTimeout(function(){document.querySelectorAll(".rv:not(.in)").forEach(function(x){x.classList.add("in")})},2200);
})();
