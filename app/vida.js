/* ARGOS · vida (life): the app reacts to what the person does.
   How it works: index.html calls VIDA.antes / VIDA.depois before and after each redraw.
   By comparing both moments, this file finds what changed (task created, completed, item saved…)
   and animates only that. Nothing here writes data, and no animation blocks a click.
   Changes from another device do not celebrate: only what the person just did. */
{
const calmo=matchMedia("(prefers-reduced-motion:reduce)");
const $=id=>document.getElementById(id),q=(s,r=document)=>r.querySelector(s),qa=(s,r=document)=>[...r.querySelectorAll(s)];
const html=document.documentElement,css=v=>CSS.escape(v);
/* ---- settings ---- */
const NIVEL={leve:{k:.4,mexe:.5,festa:false},forte:{k:1,mexe:1,festa:true},epica:{k:1.8,mexe:1.35,festa:true}};
/* the strength is chosen in the "App look" menu (visual.js); ritmo only exists to test in slow motion */
const cfg={nivel:"epica",ritmo:1};let N=NIVEL.epica;
/* #novo and #captura are service pages: nothing animates there */
const servico=()=>document.body.matches(".plain,.compact");
/* ---- curves ---- */
const SAI="cubic-bezier(.23,1,.32,1)",VAI="cubic-bezier(.77,0,.175,1)";
const mola=(quica,n=44)=>{const z=Math.max(.05,1-quica),w=Math.min(26,6.2/z),d=w*Math.sqrt(1-Math.min(.98,z*z)),p=[];for(let i=0;i<=n;i++){const t=i/n;p.push(i===n?1:+(1-Math.exp(-z*w*t)*(Math.cos(d*t)+z*w/d*Math.sin(d*t))).toFixed(4))}return`linear(${p})`};
const temL=CSS.supports("transition-timing-function","linear(0,1)");
const M1=temL?mola(.32):"cubic-bezier(.34,1.3,.64,1)",M2=temL?mola(.58):"cubic-bezier(.34,1.56,.64,1)";
if(temL)html.style.setProperty("--mola",M2);
/* ---- layer on top of everything ---- */
const capa=document.createElement("div");capa.id="vida";capa.setAttribute("aria-hidden","true");const cv=document.createElement("canvas");capa.append(cv);document.body.append(capa);
const g=cv.getContext("2d");let W=0,H=0,D=1;
const mede=()=>{W=innerWidth;H=innerHeight;D=Math.min(1.5,devicePixelRatio||1);cv.width=W*D;cv.height=H*D};mede();addEventListener("resize",mede);
const espera=(ms,f)=>setTimeout(f,ms/cfg.ritmo);
const anima=(el,kf,o)=>{const a=el.animate(kf,{easing:SAI,fill:"backwards",...o});a.playbackRate=cfg.ritmo;return a};
/* ---- period colors ---- */
let cores={},corEm=0;const cor=n=>{const t=performance.now();if(t-corEm>800){cores={};corEm=t}return cores[n]??=(getComputedStyle(html).getPropertyValue("--"+n).trim()||"#ffcf7a")};
const brilhos=new Map();function brilho(c){let k=brilhos.get(c);if(k)return k;if(brilhos.size>40)brilhos.clear();k=document.createElement("canvas");k.width=k.height=64;const x=k.getContext("2d");
  x.fillStyle=c;x.fillRect(0,0,64,64);x.globalCompositeOperation="destination-in";const r=x.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,"#000");r.addColorStop(.22,"rgba(0,0,0,.75)");r.addColorStop(.5,"rgba(0,0,0,.22)");r.addColorStop(1,"transparent");x.fillStyle=r;x.fillRect(0,0,64,64);
  x.globalCompositeOperation="source-over";const b=x.createRadialGradient(32,32,0,32,32,9);b.addColorStop(0,"#fff");b.addColorStop(1,"rgba(255,255,255,0)");x.fillStyle=b;x.fillRect(0,0,64,64);brilhos.set(c,k);return k}
/* ---- particles: spark, diamond, feather, ash, wave, comet ---- */
let P=[],rodando=0,antesT=0,passo=.016,MAX=900;const R=Math.random,TAU=Math.PI*2;
const poe=p=>{if(P.length<MAX)P.push(p);if(!rodando){antesT=0;rodando=requestAnimationFrame(quadro)}};
const amendoa=(w,h)=>{g.beginPath();g.moveTo(-w,0);g.quadraticCurveTo(0,-h*2,w,0);g.quadraticCurveTo(0,h*2,-w,0);g.closePath()};
const DES={
 faisca(p,k){const c=brilho(p.c),l=Math.hypot(p.vx,p.vy)*.035,s=p.s*(1-k*.6);g.globalAlpha=1-k*k;g.drawImage(c,p.x-s*2.4,p.y-s*2.4,s*4.8,s*4.8);if(l>3){g.strokeStyle=p.c;g.lineWidth=s*.5;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x-p.vx*.035,p.y-p.vy*.035);g.stroke()}},
 losango(p,k){g.globalAlpha=Math.min(1,(1-k)*2.4);g.translate(p.x,p.y);g.rotate(p.r);g.scale(Math.cos(p.t*p.g),1);g.rotate(.785);g.fillStyle=p.c;g.fillRect(-p.s,-p.s,p.s*2,p.s*2);g.strokeStyle="rgba(255,255,255,.55)";g.lineWidth=.8;g.strokeRect(-p.s,-p.s,p.s*2,p.s*2)},
 pena(p,k){g.globalAlpha=Math.min(1,(1-k)*2.2);g.translate(p.x+Math.sin(p.t*2.1+p.f)*22,p.y);g.rotate(Math.sin(p.t*2.1+p.f)*.6+p.r);const s=p.s;g.strokeStyle=cor("ouro");g.lineWidth=1.3;g.beginPath();g.moveTo(0,s*1.9);g.lineTo(0,-s*.4);for(let i=0;i<5;i++){const y=s*(1.4-i*.4),w=s*(.42+i*.09);g.moveTo(0,y);g.quadraticCurveTo(w*.6,y-s*.1,w,y-s*.5);g.moveTo(0,y);g.quadraticCurveTo(-w*.6,y-s*.1,-w,y-s*.5)}g.stroke();
   g.translate(0,-s*.75);g.fillStyle=cor("ouro2");g.beginPath();g.ellipse(0,0,s*.5,s*.72,0,0,TAU);g.fill();g.fillStyle=cor("ember");g.beginPath();g.arc(0,s*.1,s*.32,0,TAU);g.fill();g.fillStyle="#04100f";g.beginPath();g.arc(0,s*.14,s*.15,0,TAU);g.fill()},
 cinza(p,k){g.globalAlpha=(1-k)*.9;g.fillStyle=k<.25?p.c:p.c2;const s=p.s*(1-k*.5);g.fillRect(p.x-s/2,p.y-s/2,s,s)},
 onda(p,k){const e=1-Math.pow(1-k,3),r=p.s*e;g.globalAlpha=1-k;g.translate(p.x,p.y);g.rotate(.785+(p.redonda?0:k*.5));g.strokeStyle=p.c;g.lineWidth=p.w*(1-k)+.4;g.beginPath();p.redonda?g.arc(0,0,r,0,TAU):g.rect(-r*.7,-r*.7,r*1.4,r*1.4);g.stroke()},
 clarao(p,k){g.globalAlpha=(1-k)*(1-k);const s=p.s*(.6+k*.6);g.drawImage(brilho(p.c),p.x-s,p.y-s,s*2,s*2)},
 raio(p,k){g.globalAlpha=1-k;g.translate(p.x,p.y);g.rotate(p.r);g.fillStyle=p.c;const a=p.s*(.35+.65*(1-Math.pow(1-k,3))),b=a*(k*.8);g.beginPath();g.moveTo(b,0);g.lineTo((a+b)/2,-p.w*(1-k));g.lineTo(a,0);g.lineTo((a+b)/2,p.w*(1-k));g.fill()},
 /* the comet is an open eye: Argos takes the thing to its place */
 cometa(p,k){const e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2,u=1-e,x=u*u*p.x0+2*u*e*p.cx+e*e*p.x1,y=u*u*p.y0+2*u*e*p.cy+e*e*p.y1,vx=x-p.x,vy=y-p.y;p.x=x;p.y=y;
   if(P.length<MAX-60)for(let i=0;i<2+N.k;i++)poe({q:"faisca",x:x+(R()-.5)*8,y:y+(R()-.5)*8,vx:-vx*4+(R()-.5)*60,vy:-vy*4+(R()-.5)*60,a:.98,gr:60,v:.35+R()*.4,s:1.6+R()*2.4,c:R()<.6?p.c:cor("ouro2")});
   window.OLHOS?.olha?.(x,y,260);const s=p.s*(1+.25*Math.sin(k*Math.PI));g.globalAlpha=1;g.drawImage(brilho(p.c),x-s*3.4,y-s*3.4,s*6.8,s*6.8);g.translate(x,y);g.rotate(Math.atan2(vy,vx)*.25);amendoa(s*1.7,s*.8);g.fillStyle="#04100f";g.fill();g.save();g.clip();g.fillStyle=p.c;g.beginPath();g.arc(0,0,s*.82,0,TAU);g.fill();g.fillStyle="#04100f";g.beginPath();g.arc(0,0,s*.34,0,TAU);g.fill();g.fillStyle="#fff";g.beginPath();g.arc(-s*.24,-s*.24,s*.14,0,TAU);g.fill();g.restore();amendoa(s*1.7,s*.8);g.strokeStyle=cor("ouro2");g.lineWidth=1.6;g.stroke()}
};
const LUZ=new Set(["faisca","onda","clarao","raio"]);
function quadro(ts){
  const dt=Math.min(.1,antesT?(ts-antesT)/1000:.016)*cfg.ritmo;if(antesT)passo+=(Math.min(.1,(ts-antesT)/1000)-passo)*.08;MAX=passo>.036?320:900;antesT=ts;g.setTransform(D,0,0,D,0,0);g.clearRect(0,0,W,H);const L=P;P=[];
  for(const p of L){if(p.w8>0){p.w8-=dt;P.push(p);continue}p.t=(p.t||0)+dt;const k=p.t/p.v;if(k>=1){p.fim?.();continue}
    if(p.vx!==undefined){const a=Math.pow(p.a??1,dt*60);p.vx*=a;p.vy=p.vy*a+(p.gr||0)*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.g)p.r=(p.r||0)+p.g*dt*.3}
    g.save();if(LUZ.has(p.q))g.globalCompositeOperation="lighter";DES[p.q](p,k);g.restore();P.push(p)}
  if(P.length)rodando=requestAnimationFrame(quadro);else{rodando=0;g.clearRect(0,0,W,H)}}
const tons=()=>[cor("ouro2"),cor("ember"),cor("ouro"),cor("ember2")];
function faiscas(x,y,n,o={}){n=Math.round(n*N.k);const T=o.cores||tons();for(let i=0;i<n;i++){const a=o.dir!=null?o.dir+(R()-.5)*(o.cone||1):R()*TAU,v=(o.vel||260)*(.35+R()*.9)*Math.sqrt(N.mexe);poe({q:"faisca",x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,a:.93,gr:o.gr??260,v:.35+R()*.45,s:(o.s||2.6)*(.6+R()*.8),c:T[i%T.length],w8:o.w8||0})}}
function losangos(x,y,n,o={}){if(cfg.nivel==="leve")return;n=Math.round(n*N.k);const T=o.cores||[cor("ouro2"),cor("ouro"),cor("ember"),cor("mint")];for(let i=0;i<n;i++){const a=o.dir!=null?o.dir+(R()-.5)*(o.cone||1.4):R()*TAU,v=(o.vel||340)*(.4+R()*.8);poe({q:"losango",x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,a:.955,gr:520,v:.9+R()*.8,s:2.4+R()*3.4,g:4+R()*8,r:R()*3,c:T[i%T.length],w8:o.w8||0})}}
function penas(x,y,n,o={}){if(cfg.nivel==="leve")return;for(let i=0;i<Math.round(n*N.k);i++)poe({q:"pena",x:x+(R()-.5)*(o.larg||40),y:y+(R()-.5)*(o.alt||20),vx:(R()-.5)*(o.vel||220),vy:-(R()*(o.sobe??220)),a:.965,gr:120,v:1.8+R()*1.4,s:9+R()*8,r:(R()-.5)*1.4,f:R()*6,w8:(o.w8||0)+R()*.12})}
const onda=(x,y,s,c,o={})=>poe({q:"onda",x,y,s:s*N.mexe,c:c||cor("ouro2"),w:o.w||5,v:o.v||.5,redonda:o.redonda,w8:o.w8||0});
const clarao=(x,y,s,c,w8=0)=>poe({q:"clarao",x,y,s:s*N.mexe,c:c||cor("ember"),v:.42,w8});
const raios=(x,y,n,s,c,w8=0)=>{for(let i=0;i<n;i++)poe({q:"raio",x,y,r:i/n*TAU+.2,s:s*N.mexe*(i%2?1:.72),w:3.2,c:c||cor("ouro2"),v:.42,w8})};
function cinzas(r,o={}){const n=Math.round(Math.min(190,r.width*r.height/170)*N.k*.7);for(let i=0;i<n;i++){const u=R();poe({q:"cinza",x:r.left+u*r.width,y:r.top+R()*r.height,vx:30+R()*120,vy:-20-R()*90,a:.97,gr:-30,v:.5+R()*.7,s:1.5+R()*3.4,c:i%3?cor("ember"):cor("ouro2"),c2:"#8d8a80",w8:(1-u)*.26})}}
function cometa(a,b,o={}){const d=Math.hypot(b.x-a.x,b.y-a.y);poe({q:"cometa",x0:a.x,y0:a.y,x:a.x,y:a.y,x1:b.x,y1:b.y,cx:(a.x+b.x)/2+(b.y-a.y)*.22,cy:Math.max(26,Math.min(a.y,b.y)-Math.min(170,d*.28)),v:o.v||Math.min(.72,.34+d/2600),s:o.s||9,c:o.c||cor("ember"),w8:o.w8||0,fim:o.fim})}
const treme=p=>{try{if(cfg.nivel!=="leve")navigator.vibrate?.(p)}catch(_){}};

/* ---- animations that survive a redraw ----
   The screen replaces the whole HTML of the lists when the database answers. Each animation is registered
   by address (selector) and resumes from the same point on the new element. */
const vivas=new Map();
function toda(sel,kf,o={}){const el=q(sel);const ch=sel+"|"+(o.pseudoElement||"")+"|"+(o.nome||"");vivas.get(ch)?.a?.cancel();if(!el){vivas.delete(ch);return null}const{nome,...op}=o,a=anima(el,kf,op);vivas.set(ch,{sel,kf,op,a,el});return a}
function retoma(){for(const[ch,v]of vivas){const t=v.a.currentTime,f=v.a.effect.getComputedTiming().endTime;if(t==null||t>=f){vivas.delete(ch);continue}if(v.el.isConnected)continue;const el=q(v.sel);if(!el)continue;const a=anima(el,v.kf,v.op);a.currentTime=t;v.a=a;v.el=el}}
const solta=(nome)=>{for(const[ch,v]of vivas)if(v.op.nomeFlip===nome||ch.endsWith("|"+nome)){v.a.cancel();vivas.delete(ch)}};

/* ---- rolling numbers ---- */
const rolam=new Map();function rola(sel,de,ate,ms=520){rolam.set(sel,{de,ate,t:performance.now(),ms:ms/cfg.ritmo});passaN()}
let rn=0;function passaN(){cancelAnimationFrame(rn);const t=performance.now();for(const[s,r]of rolam){const el=q(s),k=Math.min(1,(t-r.t)/r.ms),e=1-Math.pow(1-k,3);if(el)el.textContent=Math.round(r.de+(r.ate-r.de)*e).toLocaleString("en-US");if(k>=1)rolam.delete(s)}if(rolam.size)rn=requestAnimationFrame(passaN)}

/* ---- what the person just did ---- */
let ult=-1e9,ate=0,orig=null,origEl="";
const meio=r=>({x:r.left+r.width/2,y:r.top+r.height/2});
const recente=()=>{const t=performance.now();return t-ult<1300||t<ate};
const digitando=()=>document.activeElement?.matches?.('#q,#nq,#nEd,#nEd *,#dTitle,#dNote,#dSum,#dUrl,#tTitle,#tNotes,.subin,#ntText')??false;
addEventListener("pointerdown",e=>{ult=performance.now();orig={x:e.clientX,y:e.clientY};if(festaEl)fimFesta()},true);
addEventListener("keydown",e=>{if(e.key==="Tab"||e.key==="Shift")return;ult=performance.now();if(festaEl)fimFesta()},true);
addEventListener("submit",e=>{ult=performance.now();const i=e.target.querySelector("input");if(i)orig={x:i.getBoundingClientRect().left+Math.min(120,i.offsetWidth/2),y:meio(i.getBoundingClientRect()).y};origEl="form"},true);
/* stable address of a button, so it bounces even if the list is rebuilt */
function endereco(el){if(el.id)return"#"+css(el.id);const r=el.closest("[id]");if(!r||r===document.body)return null;const t=[...el.attributes].find(x=>x.name.startsWith("data-")&&x.value&&x.name!=="data-d"),p=el.parentElement?.closest("[data-tid],[data-sid],[data-id]"),pk=p&&r.contains(p)?["tid","sid","id"].find(k=>p.dataset[k]):null;if(!t&&!pk)return null;return`#${css(r.id)} `+(pk?`[data-${pk}="${css(p.dataset[pk])}"] `:"")+(t?`[${t.name}="${css(t.value)}"]`:"."+css(el.classList[0]||"x"))}
addEventListener("click",e=>{
  if(calmo.matches||servico())return;const b=e.target.closest?.("button,a.btn,[role=button],.sw");if(!b||b.closest("#addPage,.vm,.ed"))return;ult=performance.now();
  const r=b.getBoundingClientRect(),c=e.detail?{x:e.clientX,y:e.clientY}:meio(r);orig=c;origEl=b.id||"";
  if(b.id==="dCreate"||b.id==="dCreateUnseen")ate=performance.now()+20000;
  if(b.matches(".ck,[data-etog]")){const no=q("#drw").classList.contains("on")||b.dataset.etog;if(no){const on=b.getAttribute("aria-checked")!=="true"&&!b.classList.contains("on"),m=meio(r),s=endereco(b);requestAnimationFrame(()=>marca(m,on,s,b.closest(".subl")?"sub":"tarefa"))}return}
  if(b.matches("[data-fav],.xb,#dFav"))return;
  if(b.matches(".btn.pri")){faiscas(c.x,c.y,16,{vel:300});onda(c.x,c.y,46);treme(8)}
  else if(b.matches(".btn")){faiscas(c.x,c.y,9,{vel:220});onda(c.x,c.y,32,cor("ouro"),{w:3})}
  else if(b.matches(".chip,.seg button,.cday,.inav,.sw,.pin")){faiscas(c.x,c.y,6,{vel:170,s:2});}
  else if(b.matches(".stat")){const m=meio(q(".n",b).getBoundingClientRect());onda(m.x,m.y,74);faiscas(m.x,m.y,14,{vel:260})}
  else if(!b.matches(".nb,.card,.isl,.mrow,.tt,.cbt"))faiscas(c.x,c.y,4,{vel:120,s:1.8});
  const s=b.matches(".chip,.seg button")?endereco(b):null;if(s)requestAnimationFrame(()=>toda(s,{scale:[.86,1]},{duration:480,easing:M2,nome:"quica"}));
  if(b.matches(".qadd .btn"))anima(q(".i",b)||b,q(".i",b)?{rotate:["0deg","180deg"],scale:[.7,1]}:{scale:[.9,1]},{duration:560,easing:M2});
},true);
/* checkboxes inside notes */
addEventListener("click",e=>{if(calmo.matches||!e.target.matches?.("#nEd input.nck"))return;const m=meio(e.target.getBoundingClientRect()),el=e.target;requestAnimationFrame(()=>{const on=el.hasAttribute("checked");if(on){faiscas(m.x,m.y,12,{vel:210});onda(m.x,m.y,28,cor("mint"),{w:3});}anima(el,{scale:[.6,1]},{duration:480,easing:M2})})},true);
/* checked inside the drawer or a note: the row stays in place */
function marca(m,on,s,tipo){
  if(s){toda(s,{scale:[.6,1]},{duration:620,easing:M2,nome:"quica"});if(on)toda(s+" path",{strokeDashoffset:[22,0]},{duration:240,delay:60,easing:SAI})}
  if(!on){faiscas(m.x,m.y,5,{vel:110,cores:[cor("mute")]});return}
  if(tipo==="sub"){const L=qa("#dBody .subl li"),f=L.filter(l=>l.classList.contains("done")).length,cheio=L.length>1&&f===L.length;faiscas(m.x,m.y,14,{vel:240,cores:[cor("mint"),cor("ouro2")]});onda(m.x,m.y,30,cor("mint"),{w:4});treme(10);
    if(cheio){L.forEach((l,i)=>{const c=meio(q(".ck",l).getBoundingClientRect());espera(120+i*70,()=>{faiscas(c.x,c.y,10,{vel:260});onda(c.x,c.y,34)});anima(q(".ck",l),{scale:[1,1.45,1]},{duration:420,delay:120+i*70})});}return}
}
/* card that tilts with the mouse */
if(matchMedia("(hover:hover) and (pointer:fine)").matches){let at=null;
  const fora=()=>{if(at){at.classList.remove("inclina");at.style.transform="";at=null}};
  document.addEventListener("pointermove",e=>{const c=e.target.closest?.(".card");if(c!==at)fora();if(!c||calmo.matches||cfg.nivel==="leve")return;if(!at){at=c;if(!q(":scope>.luz",c)){const l=document.createElement("i");l.className="luz";c.append(l)}c.classList.add("inclina")}
    const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5,f=9*N.mexe;c.style.transform=`perspective(900px) translateY(-6px) rotateY(${(x*f).toFixed(2)}deg) rotateX(${(-y*f).toFixed(2)}deg)`;const l=q(":scope>.luz",c);l.style.setProperty("--lx",(x+.5)*100+"%");l.style.setProperty("--ly",(y+.5)*100+"%")},{passive:true});
  document.documentElement.addEventListener("pointerleave",fora)}

/* ---- snapshot of the state, to know what changed ---- */
function foto(){const e=window.ARGOS?.estado?.();if(!e)return null;return{view:e.view,pronto:e.chegou.items&&e.chegou.todos,todos:new Map(e.todos.map(t=>[t.id,{done:!!t.done,due:t.due||""}])),items:new Map(e.items.map(i=>[i.id,{box:i.box,fav:!!i.fav,st:i.status}])),notes:new Set(e.notes.map(n=>n.id)),subs:e.curT?e.curT.id+":"+(e.curT.subtasks||[]).map(s=>s.id).join():"",filtro:e.filtro}}
function compara(a,b){const d={tNova:[],tFeita:[],tVolta:[],tFora:[],iNovo:[],iFora:[],iGuarda:[],iFav:[],iVisto:[],nNova:[]};
  for(const[id,t]of b.todos){const o=a.todos.get(id);if(!o)d.tNova.push(id);else if(o.done!==t.done)(t.done?d.tFeita:d.tVolta).push(id)}for(const id of a.todos.keys())if(!b.todos.has(id))d.tFora.push(id);
  for(const[id,i]of b.items){const o=a.items.get(id);if(!o)d.iNovo.push(id);else{if(o.box==="inbox"&&i.box!=="inbox")d.iGuarda.push(id);if(o.fav!==i.fav)d.iFav.push([id,i.fav]);if(o.st!==i.st)d.iVisto.push([id,i.st==="seen"])}}for(const id of a.items.keys())if(!b.items.has(id))d.iFora.push(id);
  for(const id of b.notes)if(!a.notes.has(id))d.nNova.push(id);
  d.dados=Object.values(d).some(x=>x.length);d.filtro=a.filtro!==b.filtro;d.subs=a.subs!==b.subs&&a.subs.split(":")[0]===b.subs.split(":")[0];d.tela=a.view!==b.view;d.algo=d.dados||d.filtro||d.subs;return d}
const LISTAS={home:[["#hTodos","data-tid"],["#hInbox","data-id",".mrow"]],todos:[["#todoGroups","data-tid"]],library:[["#libGrid","data-id",".card"]],inbox:[["#inList","data-open"]],notes:[["#nlist","data-note"]]};
/* buttons that save and close the drawer: the screen behind is already the one that counts */
const gaveta=()=>$("drw").classList.contains("on")&&!/^(dCreate|dCreateUnseen|dFile|dTodo|dDel|tDel)$/.test(origEl);
const naTela=r=>r.width>0&&r.bottom>-40&&r.top<H+40;
function posicoes(view){const m=new Map(),gav=gaveta(),L=gav?[["#dBody","data-tid"],["#dBody","data-sid"]]:LISTAS[view]||[];
  for(const[raiz,at,cl]of L){const rz=q(raiz);if(!rz)continue;const cx=rz.closest(".rol")?.getBoundingClientRect();let n=0;for(let el of rz.querySelectorAll(`${cl||""}[${at}]`)){if(++n>140)break;const id=el.getAttribute(at);if(at==="data-open")el=el.closest(".trow")||el;const r=el.getBoundingClientRect();if(!naTela(r)||(cx&&(r.bottom<cx.top+6||r.top>cx.bottom-6)))continue;
    const pn=view==="todos"&&!gav?el.closest(".tg.panel"):null;m.set(id,{r,el,pn,gn:pn&&q(".grp",pn).firstChild.textContent,sel:at==="data-open"?`${raiz} .trow:has([data-open="${css(id)}"])`:`${raiz} ${cl||""}[${at}="${css(id)}"]`})}}
  m.raiz=gav?"drw":view;m.pain=new Map(view==="todos"&&!gav?qa("#todoGroups>.tg").map((e,i)=>[q(".grp",e).firstChild.textContent,{r:e.getBoundingClientRect(),sel:`#todoGroups>.tg:nth-child(${i+1})`}]):[]);return m}
const numeros=()=>qa("#hStats .n").map(e=>e.textContent.replace(/\D/g,"")).map(t=>t===""?null:+t);

let prof=0,ultima=null,A=null,nums=null;
/* copy of a row about to leave, floating above the screen */
function fantasma(o,cls){const f=document.createElement("div");f.className="fan "+(o.el.closest(".p-tar")?"p-tar tlist":o.el.matches("li")?"tlist":"")+(cls||"");const c=o.el.cloneNode(true);c.removeAttribute("id");for(const x of qa("[id]",c))x.removeAttribute("id");f.append(c);f.style.cssText=`left:${o.r.left}px;top:${o.r.top}px;width:${o.r.width}px;height:${o.r.height}px`;capa.insertBefore(f,cv);return{f,c}}
const some=(f,ms)=>espera(ms,()=>f.remove());
function antes(){if(prof++)return;A=null;if(calmo.matches||servico())return;const b=foto();if(!ultima||!b)return;const d=compara(ultima,b);A={d,b};if(!recente())return;
  if(d.algo||d.tela)A.pos=posicoes(ultima.view);nums=ultima.view==="home"?numeros():null;
  if(d.tela){A.nav=q("#nav .nb[aria-current]")?.getBoundingClientRect()}}
function depois(){if(--prof)return;const x=A;A=null;const ant=ultima;ultima=foto();if(calmo.matches||servico())return;
  if(!ant||!ant.pronto&&ultima?.pronto){retoma();return}if(!x||!recente()){retoma();return}
  const{d}=x;if(d.tela){vivas.clear();retoma();entrada(x);if(!d.dados)return}
  if(!d.algo){retoma();return}
  retoma();if(d.dados)ate=0;aplica(x)}

/* ---- the choreography ---- */
let comboN=0,comboT=0;
const olhoCentro=()=>window.ARGOS.view()==="home"?window.OLHOS?.centro?.():null;
const botaoNav=v=>{const b=q(`#nav [data-v="${v}"]`);return b?meio((q(".i",b)||b).getBoundingClientRect()):null};
const pulaNav=v=>{toda(`#nav [data-v="${v}"] .i`,{scale:[1,1.7,1],rotate:["0deg","-14deg","0deg"]},{duration:620,easing:M1,nome:"pula"});toda(`#nav [data-v="${v}"] .bd`,{scale:[1.8,1]},{duration:560,easing:M2,nome:"pula"})};
const estat=k=>{const e=q(`#hStats .stat:nth-child(${k}) .n`);return e&&naTela(e.getBoundingClientRect())?meio(e.getBoundingClientRect()):null};
const pulaEstat=k=>toda(`#hStats .stat:nth-child(${k}) .n`,{scale:[1,1.32,1],rotate:["0deg","6deg","0deg"]},{duration:640,easing:M1,nome:"pula"});
function aplica({d,pos}){
  const v=ultima.view,gav=gaveta(),novo=posicoes(v),mesma=pos&&pos.raiz===novo.raiz,usa=new Set();let segura=0;
  /* task completed */
  for(const id of d.tFeita){const o=pos?.get(id),p=o?meio((q(".ck",o.el)||o.el).getBoundingClientRect().width?q(".ck",o.el).getBoundingClientRect():ckDe(o)):orig||{x:W/2,y:H/2};conclui(id,o,p,novo.get(id),gav);usa.add(id);if(o&&!gav)segura=520}
  for(const id of d.tVolta){const n=novo.get(id);if(n){const m=meio(q(".ck",n.el).getBoundingClientRect());faiscas(m.x,m.y,8,{vel:150,cores:[cor("mute"),cor("ouro")]});toda(n.sel+" .ck",{scale:[.6,1]},{duration:560,easing:M2,nome:"quica"})}comboN=0}
  /* deletions: turn to ash */
  const virou=d.iFora.length&&d.tNova.length;
  for(const id of[...d.tFora,...d.iFora]){const o=pos?.get(id);usa.add(id);if(!o||gav&&!o.sel.startsWith("#dBody"))continue;const{f}=fantasma(o);
    if(virou){anima(f,{opacity:[1,0],scale:[1,.9],translate:["0 0","0 -14px"]},{duration:240});some(f,230)}
    else{cinzas(o.r);anima(f,[{clipPath:"inset(0 0 0 0)",opacity:1,filter:"brightness(1)"},{clipPath:"inset(0 0 0 0)",filter:"brightness(1.9)",offset:.15},{clipPath:"inset(0 100% 0 0)",opacity:.6,filter:"brightness(1.2)"}],{duration:380,easing:"cubic-bezier(.5,.1,.3,1)"});some(f,370)}
    segura=Math.max(segura,virou?90:190)}
  /* new task: an eye leaves the field and lands in its place */
  for(const id of d.tNova){const n=novo.get(id),de=orig||{x:W/2,y:H*.4};usa.add(id);faiscas(de.x,de.y,12,{vel:230});
    if(n){const c=meio(q(".ck",n.el).getBoundingClientRect()),ms=Math.min(520,320+Math.hypot(c.x-de.x,c.y-de.y)/3);
      cometa(de,c,{v:ms/1000,fim:()=>{onda(c.x,c.y,54);faiscas(c.x,c.y,24,{vel:320});losangos(c.x,c.y,7,{dir:-1.57,cone:2.2});clarao(c.x,c.y,70);treme(12)}});
      toda(n.sel,[{opacity:0,transform:"translateY(-20px) scale(.94)"},{opacity:1,offset:.3},{opacity:1,transform:"none"}],{duration:620,delay:ms-60,easing:M1,nome:"entra"});
      toda(n.sel,{backgroundColor:[`color-mix(in srgb,${cor("ouro")} 42%,transparent)`,"transparent"]},{duration:1100,delay:ms-60,easing:"ease-out",nome:"acende"});
      toda(n.sel+" .ck",{scale:[.2,1]},{duration:700,delay:ms-20,easing:M2,nome:"quica"})}
    else{const alvo=v==="home"&&estat(3)||botaoNav("todos");if(alvo)cometa(de,alvo,{fim:()=>{onda(alvo.x,alvo.y,60);faiscas(alvo.x,alvo.y,22);v==="home"&&estat(3)?pulaEstat(3):pulaNav("todos")}})}
    const pn=v==="home"&&q("#v-home .p-tar");if(pn&&n)anima(pn,{translate:["0 0","0 5px","0 0"]},{duration:460,delay:380,easing:M1})}
  /* saved item: opens an eye on the fan or goes to the library */
  for(const id of[...d.iNovo,...d.iGuarda]){const n=novo.get(id),o=pos?.get(id),de=o&&!gav?meio(o.r):orig||{x:W/2,y:H/2};usa.add(id);
    if(o&&!gav){const{f}=fantasma(o);anima(f,{scale:[1,.4],opacity:[1,0]},{duration:320,easing:SAI});some(f,300);segura=120}
    faiscas(de.x,de.y,16);const caixa=ultima.items.get(id)?.box==="inbox",ol=v==="home"&&!caixa&&window.OLHOS?.lugar?.(id),alvo=n&&v==="library"?meio(n.r):ol||botaoNav(caixa?"inbox":"library");
    if(alvo)cometa(de,alvo,{s:12,v:.62,fim:()=>{onda(alvo.x,alvo.y,80);onda(alvo.x,alvo.y,50,cor("ember"),{w8:.07});faiscas(alvo.x,alvo.y,34,{vel:380});losangos(alvo.x,alvo.y,10);clarao(alvo.x,alvo.y,110);treme(14);if(ol){window.OLHOS.acende(id);window.OLHOS.onda(.5)}else if(!n)pulaNav(caixa?"inbox":"library")}});
    if(n)toda(n.sel,[{opacity:0,transform:"scale(.7) rotate(-4deg)"},{opacity:1,offset:.25},{opacity:1,transform:"none"}],{duration:760,delay:560,easing:M1,nome:"entra"})}
  for(const id of d.nNova){const n=novo.get(id);usa.add(id);if(n){const c=meio(n.r);toda(n.sel,[{opacity:0,transform:"translateX(-26px)"},{opacity:1,transform:"none"}],{duration:520,easing:M1,nome:"entra"});onda(c.x,c.y,60);faiscas(c.x,c.y,18)}}
  for(const[id,on]of d.iFav)favorito(id,on);
  for(const[id,vi]of d.iVisto)visto(id,vi,pos?.get(id));
  /* those that stay open or close the gap */
  if(mesma&&!(d.filtro&&digitando())){let k=0;const soF=!d.dados&&d.filtro,anda=new Map();
    for(const[nm,p]of novo.pain){const o=pos.pain.get(nm);if(!o){toda(p.sel,[{opacity:0,transform:"scale(.94)"},{opacity:1,transform:"none"}],{duration:520,delay:segura,easing:M1,nome:"flip"});continue}const dx=o.r.left-p.r.left,dy=o.r.top-p.r.top;anda.set(nm,{dx,dy});if(Math.abs(dx)>1||Math.abs(dy)>1)toda(p.sel,{translate:[`${dx}px ${dy}px`,"0px 0px"]},{duration:560,delay:segura,easing:M1,nome:"flip"})}

    for(const[id,n]of novo){if(usa.has(id)&&!(d.tVolta.includes(id)))continue;const o=pos.get(id);
      if(o){const j=o.gn&&o.gn===n.gn&&anda.get(n.gn)||{dx:0,dy:0},dx=o.r.left-n.r.left-j.dx,dy=o.r.top-n.r.top-j.dy;if(Math.abs(dx)>1||Math.abs(dy)>1)toda(n.sel,{translate:[`${dx}px ${dy}px`,"0px 0px"]},{duration:soF?460:560,delay:segura,easing:M1,nome:"flip"})}
      else if(k<16&&(d.filtro||d.subs||n.el.matches("li"))){const at=segura+240*(1-Math.pow(.82,k++));toda(n.sel,n.el.matches(".card")?[{opacity:0,transform:"scale(.82) translateY(26px)"},{opacity:1,offset:.35},{opacity:1,transform:"none"}]:[{opacity:0,transform:"translateY(14px)"},{opacity:1,transform:"none"}],{duration:520,delay:at,easing:M1,nome:"entra"})}}}
  if(d.subs){const L=qa("#dBody [data-sid]"),u=L.at(-1);if(u&&pos&&!pos.has(u.dataset.sid)){const m=meio(q(".ck",u).getBoundingClientRect());onda(m.x,m.y,34);faiscas(m.x,m.y,14);}}
  /* counters */
  if(nums&&v==="home"){const b=numeros();b.forEach((n,i)=>{const a=nums[i];if(a==null||n==null||a===n||rolam.has(`#hStats .stat:nth-child(${i+1}) .n`))return;espera(i===2&&d.tFeita.length?430:200,()=>{pulaEstat(i+1);const m=estat(i+1);if(m){onda(m.x,m.y,62,n<a?cor("mint"):cor("ouro2"),{w:3});faiscas(m.x,m.y,10,{vel:200})}});rola(`#hStats .stat:nth-child(${i+1}) .n`,a,n,700)})}
  /* achievements */
  if(d.tFeita.length){const hoje=ARGOS.hoje(),ab=[...ultima.todos.values()].filter(t=>!t.done&&t.due&&t.due<=hoje).length,era=d.tFeita.some(id=>{const t=ultima.todos.get(id);return t.due&&t.due<=hoje});if(!ab&&era)espera(850,()=>festa("Day conquered",`${ARGOS.feitasHoje()} ${ARGOS.feitasHoje()===1?"task":"tasks"} done today`))}
  if((d.iGuarda.length||d.iFora.length)&&![...ultima.items.values()].some(i=>i.box==="inbox"))espera(800,()=>festa("Inbox cleared","Everything found its place"));
}
const ckDe=o=>({left:o.r.left+4,top:o.r.top+12,width:24,height:24});
function conclui(id,o,p,real,gav){
  const t=performance.now();comboN=t-comboT<7000?comboN+1:1;comboT=t;const n=comboN,f=Math.min(2,1+(n-1)*.22);treme(n>2?[12,30,18]:14);
  const mt=cor("mint"),bate=70;clarao(p.x,p.y,64*f,mt,.05);
  onda(p.x,p.y,58*f,mt,{w8:.06});onda(p.x,p.y,86*f,cor("ouro2"),{w8:.12,w:3});raios(p.x,p.y,10,56*f,cor("ouro2"),.05);
  faiscas(p.x,p.y,26*f,{vel:330*f,w8:.06,cores:[mt,cor("ouro2"),"#ffffff",cor("ember")]});losangos(p.x,p.y,9*f,{w8:.07,dir:-1.57,cone:2.6});if(n>2)penas(p.x,p.y,2+n*.6,{w8:.1});
  window.OLHOS?.olha?.(p.x,p.y,900);
  if(n>1){const c=document.createElement("div");c.className="combo";c.textContent="×"+n;const s=document.createElement("small");s.textContent=n<4?"in a row":n<7?"unstoppable":"legendary";c.append(s);c.style.left=Math.max(10,Math.min(W-150,p.x+22))+"px";c.style.top=Math.max(20,p.y-46)+"px";c.style.fontSize=`calc(${Math.min(64,30+n*5)}px*var(--et))`;capa.append(c);anima(c,[{opacity:0,transform:"scale(.4) rotate(-10deg)"},{opacity:1,transform:"scale(1) rotate(-4deg)",offset:.28,easing:"linear"},{opacity:1,transform:"translateY(-14px) scale(1) rotate(-4deg)",offset:.7},{opacity:0,transform:"translateY(-46px) scale(.96) rotate(-2deg)"}],{duration:1150,easing:M2});some(c,1130)}
  if(gav&&real){toda(real.sel+" .ck",{scale:[.5,1]},{duration:680,easing:M2,nome:"quica"});toda(real.sel+" .ck path",{strokeDashoffset:[22,0]},{duration:240,delay:50});return}
  if(!o||gav)return;
  /* the row celebrates in place, gets struck through and only then leaves */
  const{f:el,c}=fantasma(o," sai");c.classList.add("done");const ck=q(".ck",c);anima(ck,{scale:[.55,1.5,1]},{duration:460,easing:M1});anima(q("path",ck),{strokeDashoffset:[22,0]},{duration:220,delay:bate});
  const tx=q(".tt span",c)||q(".tt",c);if(tx){const rg=document.createRange();rg.selectNodeContents(tx);const caixa=tx.getBoundingClientRect(),ls=[];for(const r of rg.getClientRects())if(r.width>2&&r.bottom<=caixa.bottom+3&&!ls.some(l=>Math.abs(l.top-r.top)<4))ls.push(r);ls.forEach((r,i)=>{const s=document.createElement("i");s.className="risco";s.style.cssText=`left:${r.left-o.r.left-3}px;top:${r.top-o.r.top+r.height*.54}px;width:${r.width+6}px`;el.append(s);anima(s,{transform:["scaleX(0)","scaleX(1)"]},{duration:230,delay:110+i*90,easing:SAI})})}
  const vai=430,cen=olhoCentro(),alvo=real?meio((q(".ck",real.el)||real.el).getBoundingClientRect()):cen||botaoNav("todos");
  anima(el,[{transform:"none",filter:"brightness(1)"},{transform:"translateX(10px)",filter:"brightness(1.5)",offset:.35},{transform:"translateX(-46px) scale(.92)",opacity:0,filter:"brightness(2.2)"}],{duration:300,delay:vai,fill:"both",easing:VAI});some(el,vai+300);
  if(alvo){const lim={x:Math.max(12,Math.min(W-12,alvo.x)),y:Math.max(12,Math.min(H-12,alvo.y))};cometa(p,lim,{w8:(vai+90)/1000,c:mt,s:10,v:.55,fim:()=>{onda(lim.x,lim.y,real?46:120,mt);faiscas(lim.x,lim.y,real?16:30,{vel:320,cores:[mt,cor("ouro2")]});if(cen&&!real){clarao(lim.x,lim.y,170,mt);OLHOS.onda(.45+Math.min(.55,n*.12))}else if(!real)pulaNav("todos")}})}
  if(real)toda(real.sel,[{opacity:0,transform:"scale(.94)"},{opacity:1,transform:"none"}],{duration:480,delay:vai+560,easing:M1,nome:"entra"});
  const pn=ultima.view==="home"&&q("#v-home .p-tar");if(pn)anima(pn,{translate:["0 0",`0 ${4*f*N.mexe}px`,"0 0"]},{duration:420,delay:50,easing:M1});
}
function favorito(id,on){const s=`#drw.on #dFav`,b=q(s)&&ARGOS.estado().curId===id?s:q(`.main>section:not([hidden]) [data-fav="${css(id)}"]`)?`.main>section:not([hidden]) [data-fav="${css(id)}"]`:null,m=b?meio((q(".i",q(b))||q(b)).getBoundingClientRect()):orig;if(!m)return;
  if(b)toda(b+" .i",on?{scale:[.2,1.7,1],rotate:["-144deg","24deg","0deg"]}:{scale:[1.3,.6,1],rotate:["0deg","-30deg","0deg"]},{duration:on?720:420,easing:M1,nome:"gira"});
  if(on){treme(10);raios(m.x,m.y,5,58,cor("ouro2"));onda(m.x,m.y,46,cor("ouro2"),{redonda:true});faiscas(m.x,m.y,22,{vel:300,cores:[cor("ouro2"),"#fff",cor("ouro")]});losangos(m.x,m.y,8,{cores:[cor("ouro2"),cor("ouro")]})}else faiscas(m.x,m.y,5,{vel:90,cores:[cor("mute")]})}
/* seen: the card's eye closes; later: it opens */
function visto(id,vi,o){const m=orig;if(m){onda(m.x,m.y,40,vi?cor("mint"):cor("ember"));faiscas(m.x,m.y,12,{vel:200,cores:vi?[cor("mint"),cor("ouro2")]:[cor("ember"),cor("ouro2")]})}window.OLHOS?.acende?.(id);
  const ol=o&&vi&&q(".cunv",o.el),base=`.main>section:not([hidden]) .card[data-id="${css(id)}"]`;
  if(ol&&!q("#drw").classList.contains("on")){const i=ol.cloneNode(true),card=o.r,l=card.left+ol.offsetLeft,t=card.top+ol.offsetTop;i.style.cssText=`position:absolute;margin:0;left:${l}px;top:${t}px`;const f=document.createElement("div");f.className="card";f.style.cssText="all:unset";f.append(i);capa.append(f);anima(i,[{scale:"1 1"},{scale:"1.25 1.25",offset:.3},{scale:"1.3 .04",opacity:1,offset:.8},{scale:"1.3 .02",opacity:0}],{duration:460,easing:VAI,fill:"both"});some(f,460);faiscas(l+19,t+14,14,{w8:.34,cores:[cor("mint"),cor("ouro2")]});toda(base+" .tag.ok",{scale:[.3,1]},{duration:520,delay:320,easing:M2,nome:"quica"})}
  else if(!vi)toda(base+" .cunv",{scale:["1.2 .02","1 1"]},{duration:520,easing:M2,nome:"quica"})}
/* screen change: the menu diamond rolls to the new tab and the screen assembles */
function entrada({nav}){
  const v=ultima.view,b=q("#nav .nb[aria-current]");
  if(b){const r=b.getBoundingClientRect(),sel="#nav .nb[aria-current]";if(nav&&innerWidth>=760){const dx=nav.left+nav.width/2-(r.left+r.width/2);toda(sel,{transform:[`translateX(calc(-50% + ${dx}px)) rotate(${dx>0?405:-315}deg)`,"translateX(-50%) rotate(45deg)"]},{duration:560,easing:M1,pseudoElement:"::after",nome:"rola"});espera(330,()=>faiscas(r.left+r.width/2,r.bottom,10,{vel:170,dir:1.57,cone:2.6}))}else{const m=meio(r);faiscas(m.x,r.top+16,9,{vel:170,dir:-1.57,cone:2})}toda(sel+" .i",{scale:[.6,1],translate:["0 5px","0 0"]},{duration:560,easing:M2,nome:"pula"})}
  monta(v)}
function monta(v,extra=0){const s=$("v-"+v);if(!s)return;const h=q(".ph h1,.ola h1",s);if(h)anima(h,[{opacity:0,transform:"translateX(-34px)"},{opacity:1,transform:"none"}],{duration:620,delay:extra});const p=q(".ph p,.h-line",s);if(p)anima(p,{opacity:[0,1]},{duration:420,delay:extra+140});
  const L={home:()=>qa(".col .panel,.stat,.bento .sec",s),library:()=>[q(".filt",s),...qa(".card",s)],inbox:()=>qa(".trow",s),todos:()=>[q(".qadd",s),...qa(".tg.panel",s)],notes:()=>[q(".nlist",s),q(".ned",s)],night:()=>[]}[v]?.()||[];
  let k=0;for(const el of L){if(!el)continue;const r=el.getBoundingClientRect();if(!naTela(r)||k>22)continue;const at=extra+300*(1-Math.pow(.86,k++)),lado=el.closest(".esq")?"-46px 0":el.closest(".dir")||el.matches(".ned")?"46px 0":el.matches(".filt,.nlist")?"-46px 0":"0 44px";
    anima(el,[{opacity:0,translate:lado,scale:el.matches(".card,.stat")?.86:.985},{opacity:1,offset:.4},{opacity:1,translate:"0 0",scale:1}],{duration:640,delay:at,easing:M1})}
  if(v==="home"){qa("#hCats .fl",s).slice(0,14).forEach((e,i)=>toda(`#hCats .bar:nth-child(${i+1}) .fl`,{transform:["scaleX(0)","scaleX(1)"],transformOrigin:["0 50%","0 50%"]},{duration:700,delay:extra+220+i*35,easing:SAI,nome:"cresce"}));numeros().forEach((n,i)=>{if(n)rola(`#hStats .stat:nth-child(${i+1}) .n`,0,n,extra?1100:650)})}
}
/* drawer: a thread of light on the edge and the cover settles */
new MutationObserver(()=>{const d=$("drw"),on=d.classList.contains("on");if(on===d._on)return;d._on=on;if(!on||calmo.matches)return;anima(d,[{transform:"translateY(-40%)",opacity:0},{opacity:1,offset:.3},{transform:"translateY(265%)",opacity:0}],{duration:900,delay:140,easing:SAI,pseudoElement:"::before"});const i=q(".dimg img.fg",d);if(i)anima(i,{scale:[1.22,1]},{duration:900,easing:SAI})}).observe($("drw"),{attributes:true,attributeFilter:["class"]});

/* ---- celebration ---- */
let festaEl=null,festaT=0;
function fimFesta(){const f=festaEl;if(!f)return;festaEl=null;clearTimeout(festaT);anima(f,{opacity:[1,0]},{duration:260,fill:"both"});some(f,250)}
function festa(tit,sub){if(calmo.matches||!N.festa)return;fimFesta();const f=document.createElement("div");f.className="festa";const r=document.createElement("div");r.className="raios";const c=document.createElement("div");c.className="cauda";const tam=Math.min(H*.3,W*.24,300);c.style.setProperty("--p",tam*.62+"px");
  const pn=q(".marca svg"),n=9;for(let i=0;i<n;i++)if(pn){const s=pn.cloneNode(true),a=(i-(n-1)/2)*(160/(n-1));c.append(s);anima(s,[{opacity:0,transform:"rotate(0deg) scale(.3)"},{opacity:1,offset:.25},{opacity:1,transform:`rotate(${a}deg) scale(1.25)`}],{duration:1000,delay:120+Math.abs(i-(n-1)/2)*38,easing:M1,fill:"both"})}
  const d=document.createElement("div");d.className="dizer";const b=document.createElement("b"),s=document.createElement("span");b.textContent=tit;s.textContent=sub;d.append(b,s);f.append(r,c,d);capa.insertBefore(f,cv);festaEl=f;
  anima(f,{opacity:[0,1]},{duration:240});anima(r,{rotate:["0deg","46deg"],scale:[.4,1]},{duration:3600,easing:SAI});anima(d,[{opacity:0,transform:"scale(.5)"},{opacity:1,transform:"none"}],{duration:820,delay:300,easing:M2});
  const x=W/2,y=H/2;treme([20,40,20,40,50]);for(let i=0;i<3;i++){onda(x,y,Math.min(W,H)*(.35+i*.16),i%2?cor("ember"):cor("ouro2"),{w8:.25+i*.14,v:.9,w:8})}clarao(x,y,Math.min(W,H)*.6,cor("ember"),.25);faiscas(x,y,70,{vel:760,w8:.28,s:3.6});for(const l of[0,1]){losangos(l?W+10:-10,H*.8,34,{dir:l?-2.2:-.94,cone:.8,vel:1100,w8:.35});faiscas(l?W:0,H*.82,30,{dir:l?-2.2:-.94,cone:.7,vel:900,w8:.35})}penas(x,-30,16,{larg:W,alt:60,sobe:-160,vel:80,w8:.4});
  window.OLHOS?.onda?.(1);festaT=setTimeout(fimFesta,3000/cfg.ritmo)}

/* ---- opening ---- */
function abertura(){
  html.classList.remove("vida-espera");if(calmo.matches||servico()||window.ARGOS?.view()!=="home")return;const leq=q(".leq"),elm=q(".elm");
  html.classList.add("vida-abre");const a=anima(leq,{"--abre":["0deg","118deg"]},{duration:1500,delay:260,easing:"cubic-bezier(.5,0,.15,1)",fill:"both"});a.finished.then(()=>{html.classList.remove("vida-abre");a.cancel()},()=>{});
  anima(elm,{opacity:[0,1]},{duration:500});anima(elm,{translate:["0px 9%","0px 0%"]},{duration:1000,composite:"add"});/* adds to the position the person chose */
  espera(260,()=>{const c=olhoCentro();if(c){onda(c.x,c.y,260,cor("ember"),{v:.9});clarao(c.x,c.y,240);faiscas(c.x,c.y,46,{vel:620,s:3})}window.OLHOS?.onda?.(1,1100)});monta("home",420)}
if(!calmo.matches)html.classList.add("vida-espera");
{let ja=false;const vai=()=>{if(ja)return;ja=true;abertura()},im=qa(".argo img"),dados=new Promise(r=>{const t=setInterval(()=>{const c=window.ARGOS?.estado?.().chegou;if(c&&c.items&&c.todos){clearInterval(t);r()}},40);setTimeout(()=>{clearInterval(t);r()},2500)});Promise.all([dados,...im.map(i=>i.decode?i.decode().catch(()=>{}):0)]).then(vai);setTimeout(vai,3500)}

window.VIDA={cfg,antes,depois,festa,
  /* preview of the chosen strength, on the button itself */
  amostra:el=>{if(calmo.matches)return;const m=meio(el.getBoundingClientRect());onda(m.x,m.y,70,cor("mint"));raios(m.x,m.y,8,52);faiscas(m.x,m.y,24,{vel:320});losangos(m.x,m.y,9,{dir:-1.57,cone:2.6});if(cfg.nivel==="epica")penas(m.x,m.y,2)},
  abertura:()=>{if(ARGOS.view()!=="home")q('#nav [data-v="home"]').click();scrollTo(0,0);setTimeout(abertura,60)},
  nivel:n=>{cfg.nivel=NIVEL[n]?n:"epica";N=NIVEL[cfg.nivel];html.dataset.vida=cfg.nivel;if(!N.festa)fimFesta()},calmo:()=>calmo.matches,vivas,cor};
try{window.VIDA.nivel(localStorage.getItem("argos-animacao"))}catch(_){}
ultima=foto();
}
