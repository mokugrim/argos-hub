/* The hundred eyes: each one is a saved item. Open = not seen yet. Closed = seen. */
{
const P=[[0.6886,0.7508,0.0255,0.0143,1.712],[0.6877,0.6682,0.0255,0.0143,1.401],[0.6688,0.5898,0.0255,0.0143,1.089],[0.6337,0.5234,0.0255,0.0143,0.778],[0.5857,0.4752,0.0255,0.0143,0.467],[0.5295,0.4499,0.0255,0.0143,0.156],[0.4705,0.4499,0.0255,0.0143,-0.156],[0.4143,0.4752,0.0255,0.0143,-0.467],[0.3663,0.5234,0.0255,0.0143,-0.778],[0.3312,0.5898,0.0255,0.0143,-1.089],[0.3123,0.6682,0.0255,0.0143,-1.401],[0.3114,0.7508,0.0255,0.0143,-1.712],[0.7342,0.773,0.0239,0.0134,1.751],[0.7378,0.6955,0.0239,0.0134,1.517],[0.7284,0.619,0.0239,0.0134,1.284],[0.7066,0.5476,0.0239,0.0134,1.05],[0.6736,0.4852,0.0239,0.0134,0.817],[0.6312,0.4352,0.0239,0.0134,0.584],[0.5817,0.4002,0.0239,0.0134,0.35],[0.5277,0.3823,0.0239,0.0134,0.117],[0.4723,0.3823,0.0239,0.0134,-0.117],[0.4183,0.4002,0.0239,0.0134,-0.35],[0.3688,0.4352,0.0239,0.0134,-0.584],[0.3264,0.4852,0.0239,0.0134,-0.817],[0.2934,0.5476,0.0239,0.0134,-1.05],[0.2716,0.619,0.0239,0.0134,-1.284],[0.2622,0.6955,0.0239,0.0134,-1.517],[0.2658,0.773,0.0239,0.0134,-1.751],[0.7833,0.7951,0.0232,0.013,1.774],[0.7892,0.72,0.0232,0.013,1.587],[0.7851,0.6448,0.0232,0.013,1.401],[0.7711,0.5718,0.0232,0.013,1.214],[0.7476,0.5038,0.0232,0.013,1.027],[0.7155,0.4431,0.0232,0.013,0.84],[0.6759,0.3918,0.0232,0.013,0.654],[0.6302,0.3517,0.0232,0.013,0.467],[0.58,0.3241,0.0232,0.013,0.28],[0.527,0.3101,0.0232,0.013,0.093],[0.473,0.3101,0.0232,0.013,-0.093],[0.42,0.3241,0.0232,0.013,-0.28],[0.3698,0.3517,0.0232,0.013,-0.467],[0.3241,0.3918,0.0232,0.013,-0.654],[0.2845,0.4431,0.0232,0.013,-0.84],[0.2524,0.5038,0.0232,0.013,-1.027],[0.2289,0.5718,0.0232,0.013,-1.214],[0.2149,0.6448,0.0232,0.013,-1.401],[0.2108,0.72,0.0232,0.013,-1.587],[0.2167,0.7951,0.0232,0.013,-1.774],[0.8358,0.8179,0.023,0.0129,1.79],[0.8434,0.7438,0.023,0.0129,1.634],[0.8426,0.6689,0.023,0.0129,1.478],[0.8335,0.5951,0.023,0.0129,1.323],[0.8164,0.5242,0.023,0.0129,1.167],[0.7916,0.4578,0.023,0.0129,1.012],[0.7598,0.3976,0.023,0.0129,0.856],[0.7217,0.345,0.023,0.0129,0.7],[0.6783,0.3014,0.023,0.0129,0.545],[0.6305,0.2677,0.023,0.0129,0.389],[0.5796,0.2447,0.023,0.0129,0.233],[0.5268,0.2331,0.023,0.0129,0.078],[0.4733,0.2331,0.023,0.0129,-0.078],[0.4204,0.2447,0.023,0.0129,-0.233],[0.3695,0.2677,0.023,0.0129,-0.389],[0.3217,0.3014,0.023,0.0129,-0.545],[0.2783,0.345,0.023,0.0129,-0.7],[0.2402,0.3976,0.023,0.0129,-0.856],[0.2084,0.4578,0.023,0.0129,-1.012],[0.1836,0.5242,0.023,0.0129,-1.167],[0.1665,0.5951,0.023,0.0129,-1.323],[0.1574,0.6689,0.023,0.0129,-1.478],[0.1566,0.7438,0.023,0.0129,-1.634],[0.1642,0.8179,0.023,0.0129,-1.79],[0.8941,0.8425,0.0232,0.013,1.801],[0.9029,0.768,0.0232,0.013,1.667],[0.9045,0.6925,0.0232,0.013,1.534],[0.8989,0.6174,0.0232,0.013,1.401],[0.8862,0.544,0.0232,0.013,1.267],[0.8667,0.4735,0.0232,0.013,1.134],[0.8407,0.4074,0.0232,0.013,1.0],[0.8086,0.3466,0.0232,0.013,0.867],[0.771,0.2924,0.0232,0.013,0.734],[0.7286,0.2457,0.0232,0.013,0.6],[0.6822,0.2073,0.0232,0.013,0.467],[0.6325,0.1779,0.0232,0.013,0.334],[0.5805,0.158,0.0232,0.013,0.2],[0.527,0.1479,0.0232,0.013,0.067],[0.473,0.1479,0.0232,0.013,-0.067],[0.4195,0.158,0.0232,0.013,-0.2],[0.3675,0.1779,0.0232,0.013,-0.334],[0.3178,0.2073,0.0232,0.013,-0.467],[0.2714,0.2457,0.0232,0.013,-0.6],[0.229,0.2924,0.0232,0.013,-0.734],[0.1914,0.3466,0.0232,0.013,-0.867],[0.1593,0.4074,0.0232,0.013,-1.0],[0.1333,0.4735,0.0232,0.013,-1.134],[0.1138,0.544,0.0232,0.013,-1.267],[0.1011,0.6174,0.0232,0.013,-1.401],[0.0955,0.6925,0.0232,0.013,-1.534],[0.0971,0.768,0.0232,0.013,-1.667],[0.1059,0.8425,0.0232,0.013,-1.801],[0.5,0.573,0.0357,0.0207,0]],TERC=P.pop();
const stage=document.getElementById("stage"),argo=document.getElementById("argo"),cf=document.getElementById("cvFan"),ce=document.getElementById("cvElm"),tip=document.getElementById("otip"),leg=document.getElementById("oleg");
const cfg={iris:1,brilho:1,pisca:1,segue:1,faisca:1},cor=c=>window.ED_TOM?window.ED_TOM("olho",c):c,frio=c=>window.ED_TOM?window.ED_TOM("feito",c):c;let luz=[255,130,40],luz2=[255,150,50];
const calmo=matchMedia("(prefers-reduced-motion:reduce)").matches;
/* vida.js: flash of each eye (0 to 1), wave delay and where to look */
const lam=P.map(()=>0),lamT=P.map(()=>-1);let terco=0,mira=null;
let W=0,H=0,dpr=1,its=[],mx=.5,my=.45,gx=.5,gy=.45,hov=-1,last=0,raf=0;
const pis=P.map(()=>({t:Math.random()*9+2,v:0}));const pist={t:4,v:0};
const amb=[...Array(102)].map(()=>({x:Math.random(),y:Math.random(),s:.4+Math.random(),f:Math.random()*6}));
/* ready-made irises: drawn once */
const iris=(a,b,c)=>{const n=128,k=document.createElement("canvas");k.width=k.height=n;const g=k.getContext("2d"),r=n/2;
  let q=g.createRadialGradient(r,r,r*.18,r,r,r);q.addColorStop(0,"#fff3cf");q.addColorStop(.28,a);q.addColorStop(.62,b);q.addColorStop(.9,c);q.addColorStop(1,"#02090a");
  g.fillStyle=q;g.beginPath();g.arc(r,r,r,0,7);g.fill();
  for(let i=0;i<90;i++){const t=i/90*Math.PI*2,l=.55+.38*Math.abs(Math.sin(i*7.3));g.strokeStyle=i%2?"rgba(255,240,200,.20)":"rgba(0,10,12,.28)";g.lineWidth=1.3;g.beginPath();g.moveTo(r+Math.cos(t)*r*.36,r+Math.sin(t)*r*.36);g.lineTo(r+Math.cos(t+.04)*r*l,r+Math.sin(t+.04)*r*l);g.stroke()}
  g.fillStyle="#010506";g.beginPath();g.arc(r,r,r*.36,0,7);g.fill();g.fillStyle="rgba(255,255,255,.92)";g.beginPath();g.arc(r*.80,r*.74,r*.11,0,7);g.fill();return k};
let I1,I2,I3,traco;function tinge(){const n=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));I1=iris(cor("#ffb14a"),cor("#ff6a13"),cor("#5c1c02"));I2=iris(frio("#8ff5e4"),frio("#17a398"),frio("#06393b"));I3=iris(cor("#ffd98a"),cor("#ff7a1f"),frio("#0b5a5b"));luz=n(cor("#ff8228"));luz2=n(cor("#ff9632"));traco=`rgba(${n(frio("#96e2d6"))},.62)`}tinge();
const amendoa=(g,w,h)=>{g.beginPath();g.moveTo(-w,0);g.quadraticCurveTo(0,-h*2,w,0);g.quadraticCurveTo(0,h*2,-w,0);g.closePath()};
function olho(g,p,img,ab,r,brilho){const w=p[2]*W*.94,h=p[3]*W*.92,x=p[0]*W,y=p[1]*H;
  g.save();g.translate(x,y);g.rotate(p[4]);
  if(brilho){const q=g.createRadialGradient(0,0,h*.3,0,0,w*1.9);q.addColorStop(0,`rgba(${luz},${Math.min(1,.42*brilho*cfg.brilho)})`);q.addColorStop(1,`rgba(${luz},0)`);g.fillStyle=q;g.fillRect(-w*2,-w*2,w*4,w*4)}
  if(ab>.04){g.save();amendoa(g,w,h*ab);g.clip();g.fillStyle="#04100f";g.fillRect(-w,-h*2,w*2,h*4);
    let dx=gx-p[0],dy=(gy-p[1])*H/W;const m=Math.hypot(dx,dy)||1,k=Math.min(1,m*4);dx=dx/m*k*w*.34*cfg.segue;dy=dy/m*k*h*.38*cfg.segue;
    const c=Math.cos(-p[4]),s=Math.sin(-p[4]),R=h*r*cfg.iris;g.drawImage(img,dx*c-dy*s-R,dx*s+dy*c-R,R*2,R*2);g.restore()}
  else{g.strokeStyle=traco;g.lineWidth=Math.max(1,W/1100);g.beginPath();g.moveTo(-w*.86,-h*.02);g.quadraticCurveTo(0,h*.85,w*.86,-h*.02);g.stroke();
    g.beginPath();for(const t of[-.5,0,.5]){g.moveTo(t*w,h*(.40-.18*Math.abs(t)));g.lineTo(t*w*1.18,h*(.72-.18*Math.abs(t)))}g.stroke()}
  g.restore()}
function pisca(o,dt){o.t-=dt*cfg.pisca;if(o.t<0){o.v=1;o.t=4+Math.random()*12}if(o.v>0)o.v=Math.max(0,o.v-dt*5);return 1-Math.sin(o.v*Math.PI)}
function desenha(ts){
  const dt=Math.min(.1,(ts-last)/1000||0);last=ts;if(mira&&ts>mira.ate)mira=null;{const X=mira?mira.x:mx,Y=mira?mira.y:my,v=mira?.3:.14;gx+=(X-gx)*v;gy+=(Y-gy)*v}
  for(let i=0;i<lam.length;i++){if(lamT[i]>=0&&(lamT[i]-=dt)<0){lam[i]=1;lamT[i]=-1}lam[i]=Math.max(0,lam[i]-dt*1.25)}terco=Math.max(0,terco-dt*1.1);
  const g=cf.getContext("2d");g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,W,H);
  for(let i=0;i<P.length;i++){const it=its[i];if(!it)continue;const ab=it.status!=="seen",q=calmo?1:pisca(pis[i],dt);
    const L=lam[i];if(L>.02)olho(g,P[i],ab?I1:I3,ab?1:Math.min(1,L*2),1+.12*L,(ab?.8:0)+1.9*L);else if(i===hov)olho(g,P[i],ab?I1:I2,1,1.0,1);else if(ab)olho(g,P[i],I1,q,.98,.8);else olho(g,P[i],I2,0,.9,0)}
  if(!calmo&&!window.FUNDO?.ativo)for(const a of amb.slice(0,Math.round(34*cfg.faisca))){a.y-=dt*.035*a.s;if(a.y<-.02){a.y=1;a.x=Math.random()}const x=(a.x+Math.sin(ts/2600+a.f)*.012)*W;g.fillStyle=`rgba(${luz2},${.55*Math.sin(Math.PI*Math.min(1,Math.max(0,a.y)))})`;g.beginPath();g.arc(x,a.y*H,a.s*1.5,0,7);g.fill()}
  const e=ce.getContext("2d");e.setTransform(dpr,0,0,dpr,0,0);e.clearRect(0,0,W,H);
  if(!window.MASCARA?.ativa){
  olho(e,TERC,I3,calmo||terco>.02?1:pisca(pist,dt),1.02+.14*terco,1+2.2*terco);
  for(const s of[-1,1]){const x=(.5+s*.0545+(gx-.5)*.010)*W,y=(.706+(gy-.5)*.008)*H,r=W*.0085,q=e.createRadialGradient(x,y,0,x,y,r*3.4);q.addColorStop(0,"rgba(255,236,190,.98)");q.addColorStop(.16,`rgba(${luz2},${Math.min(1,.85*cfg.brilho)})`);q.addColorStop(1,`rgba(${luz2},0)`);e.fillStyle=q;e.fillRect(x-r*4,y-r*4,r*8,r*8)}}
  if(!calmo){argo.style.setProperty("--px",(gx-.5).toFixed(4));argo.style.setProperty("--py",(gy-.5).toFixed(4))}
}
let ult=0;function roda(ts){raf=0;if(document.hidden||window.ARGOS?.view()!=="home"||scrollY>stage.offsetHeight)return;if(ts-ult>30){ult=ts;desenha(ts)}if(!calmo)raf=requestAnimationFrame(roda)}
const liga=()=>{if(!raf)raf=requestAnimationFrame(roda)};
function mede(){const r=cf.parentElement;W=r.offsetWidth;H=r.offsetHeight;const t=e=>+getComputedStyle(e).scale||1,z=t(argo)*Math.max(t(r),t(ce.parentElement));dpr=Math.min(Math.min(2,devicePixelRatio||1)*Math.max(1,z),Math.max(2600/W,1));for(const c of[cf,ce]){c.width=W*dpr;c.height=H*dpr}liga()}
const roMede=new ResizeObserver(mede);roMede.observe(argo);
function dados(){its=window.ARGOS?window.ARGOS.olhos():[];
  /* the outer row lights first: those are the newest items */
  const ord=[...P.keys()].sort((a,b)=>fila(b)-fila(a)||Math.abs(P[a][0]-.5)-Math.abs(P[b][0]-.5));const n=[];ord.forEach((k,i)=>{n[k]=its[i]});its=n;
  const ab=its.filter(i=>i&&i.status!=="seen").length,t=its.filter(Boolean).length;leg.textContent=t?`${ab} ${ab===1?"open eye":"open eyes"}: things you haven't seen yet. Click an eye to open one.`:"Every saved item opens an eye.";liga()}
const fila=k=>Math.round(Math.hypot((P[k][0]-.5)*8.4,(4.31/6-P[k][1])*6)*2.2);
window.addEventListener("argos-dados",()=>queueMicrotask(dados));
const perto=e=>{const r=cf.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;mx=x;my=y;if(e.target.closest(".panel,.base .stats,.syncCard,.ola"))return-1;let b=-1,bd=.03;
  {const q=ce.getBoundingClientRect();const X=Math.abs((e.clientX-q.left)/q.width-.5),Y=(e.clientY-q.top)/q.height;if(window.MASCARA?.ativa?(X/.135)**2+((Y-.67)/.27)**2<1:X<.09&&Y>.5)return-1}
  P.forEach((p,i)=>{if(!its[i])return;const d=Math.hypot(p[0]-x,(p[1]-y)*H/W);if(d<bd){bd=d;b=i}});return b};
stage.addEventListener("pointermove",e=>{const b=perto(e);if(b!==hov){hov=b;stage.style.cursor=b<0?"":"pointer";tip.hidden=b<0;if(b>=0){const i=its[b];tip.textContent=i.title;const r=cf.getBoundingClientRect(),s=stage.getBoundingClientRect();tip.style.left=Math.max(130,Math.min(s.width-130,r.left-s.left+P[b][0]*r.width))+"px";tip.style.top=r.top-s.top+P[b][1]*r.height-P[b][2]*r.width-10+"px"}}liga()});
stage.addEventListener("pointerleave",()=>{hov=-1;tip.hidden=true;mx=.5;my=.45});
stage.addEventListener("click",e=>{const b=perto(e);if(b>=0){e.stopPropagation();window.ARGOS.abrir(its[b].id)}});
document.addEventListener("visibilitychange",liga);window.addEventListener("scroll",liga,{passive:true});window.addEventListener("hashchange",liga);document.addEventListener("click",()=>setTimeout(liga,30));
dados();mede();
const tela=(c,x,y)=>{const r=c.getBoundingClientRect();return{x:r.left+x*r.width,y:r.top+y*r.height}};
window.OLHOS={cfg,inclina:(x,y)=>{const c=v=>Math.max(-.45,Math.min(.45,v));mx=.5+c(x);my=.45+c(y);liga()},mede,refaz:()=>{tinge();liga()},liga,
  /* wave of light from the helmet outward; forca 0 to 1 says how far it reaches */
  onda:(forca=1,ms=620)=>{if(calmo)return;terco=1;window.MASCARA?.acorda?.();P.forEach((p,i)=>{if(!its[i])return;const d=Math.max(0,Math.min(1,(Math.hypot((p[0]-.5)*8.4,(4.31/6-p[1])*6)-1.3)/2.7));if(d<=forca+.02)lamT[i]=.04+d*ms/1000});liga()},
  acende:id=>{const i=its.findIndex(x=>x&&x.id===id);if(i>=0){lamT[i]=0;liga()}},
  lugar:id=>{const i=its.findIndex(x=>x&&x.id===id);if(i<0)return null;const q=tela(cf,P[i][0],P[i][1]);return q.y>0&&q.y<innerHeight?q:null},
  terco:()=>terco,mira:()=>mira,
  centro:()=>{const q=window.MASCARA?.centro()||tela(ce,TERC[0],TERC[1]);return q.y>0&&q.y<innerHeight?q:null},
  olha:(x,y,ms=600)=>{if(calmo)return;const r=cf.getBoundingClientRect();if(!r.width)return;mira={x:(x-r.left)/r.width,y:(y-r.top)/r.height,ate:performance.now()+ms}}};
}
