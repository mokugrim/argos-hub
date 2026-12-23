/* The Argos living background. By day, embers rise from a forge in three dimensions; at night they rise and become the sky.
   The sky is the real one: HYG catalog stars around the Pavo constellation, where Hera placed the eyes of Argos,
   and the Milky Way in its true position. visual.js controls it ("Living background" group) through FUNDO.poe(values).
   Without WebGL2 none of this shows and the screen stays plain. */
{
const palco=document.getElementById("stage"),argo=document.getElementById("argo"),html=document.documentElement,calmo=matchMedia("(prefers-reduced-motion:reduce)"),pequeno=matchMedia("(max-width:759px)").matches;
const cv=document.createElement("canvas"),cf=document.createElement("canvas"),rot=document.createElement("div");
cv.id="cvFundo";cf.id="cvFrente";rot.className="pavao";for(const c of[cv,cf,rot])c.setAttribute("aria-hidden","true");
rot.innerHTML="<b>Pavo</b>The constellation where Hera kept the eyes of Argos.";
/* percentages, as in the controls */
const A={fvp:100,fvm:100,fbq:100,fbt:100,fbv:100,fbs:100,fbf:100,fbc:100,feq:100,feb:100,fec:100,fen:100,fep:100,feg:100,fes:100},p=k=>A[k]/100;
let cor={brasa:[1,.48,.12],vidro:[.11,.33,.32],metal:[.86,.7,.42]},pronto=null;
const lin=h=>[1,3,5].map(i=>(parseInt(h.slice(i,i+2),16)/255)**2.2);
window.FUNDO={ativo:false,poe(v){for(const k in A)if(k in v)A[k]=+v[k];for(const k of["brasa","vidro","metal"])if(v[k])cor[k]=lin(v[k]);pronto?.acorda()},rajada:()=>pronto?.rajada()};

const V0="#version 300 es\nprecision highp float;\n",MAX=pequeno?420:1100,DIR=Math.PI/180;
/* stereographic projection centered on Pavo: turning the sky means turning around it */
const CEU=`uniform mat3 uCam;uniform vec2 uTela,uPav,uMouse;uniform float uEsc,uDpr,uN;
vec2 ceu(vec3 d){vec3 q=uCam*d;float k=q.z<-.86?1e5:2./(1.+q.z);return uPav+vec2(q.x,-q.y)*k*uEsc-uMouse*7.;}
vec4 clip(vec2 px){return vec4(px.x/uTela.x*2.-1.,1.-px.y/uTela.y*2.,0.,1.);}
`;
const FIM=`vec4 sai(vec3 c){c=max(c,0.);return vec4(c,min(1.,max(c.r,max(c.g,c.b))));}
`;
const RUIDO=`float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float rd(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*rd(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.1;a*=.5;}return s;}
`;
const PROG={
/* low resolution mist: Milky Way at night, smoke and heat by day. Stored as a square root to avoid banding */
nevoa:[`const vec2 Q[3]=vec2[](vec2(-1,-1),vec2(3,-1),vec2(-1,3));void main(){gl_Position=vec4(Q[gl_VertexID],0,1);}`,
CEU+RUIDO+`uniform vec3 uBrasa,uVidro;uniform float uT,uVia,uCalor,uSop;out vec4 o;
const vec3 POLO=vec3(-.8677,-.1981,.4560),CEN=vec3(-.0549,-.8734,-.4838);
void main(){vec2 uv=gl_FragCoord.xy/uTela*uDpr;uv.y=1.-uv.y;vec2 px=uv*uTela;vec3 c=vec3(0.);
 if(uN>.01){vec2 e=(px-uPav+uMouse*7.)/uEsc;e.y=-e.y;float r=length(e),th=2.*atan(r*.5);vec3 d=transpose(uCam)*vec3(r>0.?e/r*sin(th):vec2(0.),cos(th));
  float b=asin(clamp(dot(d,POLO),-1.,1.)),l=atan(dot(d,cross(POLO,CEN)),dot(d,CEN));vec3 X=cross(POLO,CEN);vec2 g=vec2(dot(d,X),dot(d,POLO))/sqrt(max(.04,.5+.5*dot(d,CEN)));/* no seam at the galactic pole */
  float n=fbm(g*5.),m=fbm(g*11.+n*2.4+3.),lg=.10+.13*exp(-l*l*2.2),faixa=exp(-pow((b+(n-.5)*.16)/lg,2.)),nuc=exp(-l*l*3.2);
  float fenda=smoothstep(.40,.66,fbm(vec2(g.x*3.4,g.y*13.)+m*.9))*exp(-pow((b-.02)/.10,2.));
  float luz=faixa*(.30+.95*m)*(.45+1.1*nuc)*(1.-.82*fenda);
  vec3 frio=uVidro*1.5+vec3(.02,.03,.05),quente=mix(vec3(1.,.72,.5),uBrasa,.35);
  c+=(mix(frio,quente,nuc*.6*faixa)*pow(luz,1.6)*.85+uBrasa*pow(max(0.,fbm(g*7.+20.)-.44),1.6)*faixa*.62+frio*pow(max(0.,fbm(g*2.6+9.)-.47),1.6)*.35)*uVia*uN;}
 if(uN<.99){float a=1.-uv.y;vec2 q=vec2(px.x/uTela.y*2.2,uv.y*2.2);float f=fbm(q*1.3+vec2(0.,uT*.55)+fbm(q*2.1+vec2(uT*.08,uT*.3))*1.5);
  float chao=pow(uv.y,3.2),lado=.55+.45*cos((uv.x-.5)*3.6);
  c+=(uBrasa*(chao*(.03+.75*f*f*f)*lado*(1.+.8*uSop))+uBrasa*vec3(1.,.8,.6)*pow(max(0.,f-.50),2.)*.7*smoothstep(0.,.9,uv.y)+uVidro*pow(max(0.,f-.40),2.)*a*.7)*uCalor*(1.-uN);}
 o=vec4(sqrt(clamp(c,0.,1.)),1.);}`],
quadro:[`const vec2 Q[3]=vec2[](vec2(-1,-1),vec2(3,-1),vec2(-1,3));out vec2 u;void main(){u=Q[gl_VertexID]*.5+.5;gl_Position=vec4(Q[gl_VertexID],0,1);}`,
FIM+`in vec2 u;uniform sampler2D uTex;uniform float uF,uS;out vec4 o;void main(){vec3 c=texture(uTex,u).rgb;c*=c;c=pow(c,vec3(1./1.6))*uF;float g=fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))+uS));o=sai(c+(g-.5)/255.);}`],
estrela:[CEU+`layout(location=0)in vec3 d;layout(location=1)in vec4 q;/* magnitude, color, luck, luck */
uniform float uT,uBri,uCint,uOuro,uPulso;uniform vec3 uMetal;out vec3 vC;out float vK,vG;
void main(){float m=q.x,li=.38+.55*q.z,ac=smoothstep(li-.04,li+.05,uN),es=ac*(1.-ac)*4.;
 float f=pow(10.,-.19*(m-1.2)),ti=1.+uCint*(.32*sin(uT*(1.3+q.z*3.1)+q.w*40.)*sin(uT*(.7+q.w*2.3)+q.z*30.)+.10*sin(uT*9.+q.w*90.))*min(1.,.45+m*.12);
 float s=(1.5+2.7*f)*(1.+es*1.6)+uOuro*2.6;vG=smoothstep(.75,1.7,f)+uOuro*.8;s*=1.+vG*2.4;s*=min(1.,.62+uTela.x/3200.);
 vec2 px=ceu(d);gl_Position=clip(px);gl_PointSize=max(1.6,s*2.*uDpr);vK=s;
 vec3 az=vec3(.66,.79,1.),br=vec3(1.,.97,.92),am=vec3(1.,.80,.55);float c=q.y;vC=c<.35?mix(az,br,smoothstep(-.15,.35,c)):mix(br,am,smoothstep(.45,1.45,c));vC=mix(vC,uMetal*1.35+.18,uOuro*.75);
 vC*=min(1.9,.34+1.15*f)*ti*ac*uBri*(1.+es*2.+uPulso*.9);}`,
FIM+`in vec3 vC;in float vK,vG;out vec4 o;void main(){vec2 p=gl_PointCoord*2.-1.;float r=length(p);if(r>1.)discard;float k=1.+vG*2.4,n=exp(-r*r*k*k*5.2),h=pow(1.-r,3.)*.16*min(1.,vG+.2);
 float z=vG*.55*(exp(-abs(p.x)*k*9.)*exp(-abs(p.y)*3.6)+exp(-abs(p.y)*k*9.)*exp(-abs(p.x)*3.6))*(1.-r);o=sai(vC*(n+h+z));}`],
fio:[CEU+`layout(location=0)in vec3 d;layout(location=1)in float t;out float vT;void main(){vT=t;gl_Position=clip(ceu(d));}`,
FIM+`in float vT;uniform float uDes,uF;uniform vec3 uMetal;out vec4 o;void main(){if(vT>uDes)discard;o=sai(uMetal*uF*(.8+2.2*smoothstep(.07,0.,uDes-vT)*step(uDes,.999)));}`],
/* embers: position comes only from time and each one's luck, so the CPU does no per-ember work */
brasa:[CEU+`layout(location=0)in vec4 r;layout(location=1)in vec4 alvo;
uniform float uT,uR,uTam,uSop,uFrente,uPulso;uniform vec2 uPt,uVento,uCena;uniform vec3 uBrasa,uVidro;out vec3 vC;out vec2 vD;out float vB,vL;
float h(float n){return fract(sin(n*127.1)*43758.5453);}
float vida;float S;
vec2 onde(float t){float z=r.z,ci=r.w+t*(.035+.05*h(r.x*91.))*(.55+S*.55),n=floor(ci),f=ci-n;vida=f;float x=h(r.x*7.3+n*1.7),y=1.06-f*1.22;
 float am=(26.+70.*h(r.y*33.))*S;vec2 w=vec2(sin(f*(7.+9.*r.y)+r.x*40.+t*.35)+.55*sin(f*19.+r.y*60.+t*.8),0.);
 float con=1.-.18*f;/* hot air pulls slightly toward the middle */
 return vec2((.5+(x-.5)*1.24*con)*uCena.x+w.x*am+uVento.x*S*(.4+f),y*uCena.y);}
void main(){float z=r.z;S=mix(.42,1.75,z*z);vec2 a=onde(uT),b=onde(uT+.10);float vi;a=onde(uT);vi=vida;
 vec2 e=a-uPt;float k=exp(-dot(e,e)/(26000.*S));a+=(normalize(e+.01)*70.)*k*uSop*S;b+=normalize(e+.01)*70.*k*uSop*S;
 a-=uMouse*(8.+44.*z*z);b-=uMouse*(8.+44.*z*z);
 float fimv=.42+.6*h(r.y*51.),al=smoothstep(0.,.05,vi)*(1.-smoothstep(fimv-.28,fimv,vi)),tr=clamp(vi/fimv,0.,1.);
 float dof=abs(z-.52)*2.;dof*=dof;float tam=(.9+1.7*h(r.x*17.))*S*uTam,bo=dof*(z>.52?15.:3.)*uTam;
 float pis=.72+.28*sin(uR*(5.+9.*r.x)+r.y*50.);
 vec3 c=mix(mix(vec3(1.,.80,.45),uBrasa,smoothstep(0.,.45,tr)),uBrasa*vec3(.75,.42,.3),smoothstep(.6,1.,tr))*1.9;
 /* the passage: an ember with a destination flies to its star; one without becomes cold dust */
 if(alvo.w>.5){float d0=r.x*.42,g=smoothstep(d0,d0+.5,uN);if(g>0.){g=g*g*(3.-2.*g);vec2 s=ceu(alvo.xyz),m=a;a=mix(m,s,g)+vec2((r.y-.5)*260.*sin(g*3.1416),0.);b=mix(m,s,min(1.,g+.05))+vec2((r.y-.5)*260.*sin(min(1.,g+.05)*3.1416),0.);
   al=mix(al,1.,smoothstep(0.,.15,g))*(1.-smoothstep(.9,1.,g));c=mix(c,vec3(1.,.95,.85)*1.2,g*.8);bo*=1.-g;}}
 else{c=mix(c,uVidro*1.6+.22,uN);al*=mix(1.,.34,uN);}
 vec2 v=b-a;float ve=length(v);vD=ve>.01?v/ve:vec2(0.,-1.);float est=clamp(ve*.10/max(1.,tam+bo),0.,2.6)*(1.-smoothstep(0.,4.,bo));vL=1.+est;
 float R=(tam*2.6+bo);vB=smoothstep(2.,9.,bo);
 vC=c*al*pis*(1.+uPulso*.8)/(1.+bo*bo*.055)*(.35+.65*S);
 gl_PointSize=R*2.*vL*uDpr;gl_Position=al<.004?vec4(9.,9.,9.,1.):clip(a);}`,
FIM+`in vec3 vC;in vec2 vD;in float vB,vL;out vec4 o;void main(){vec2 p=gl_PointCoord*2.-1.;p=vec2(dot(p,vD),dot(p,vec2(-vD.y,vD.x)));p.y*=vL;float r=length(p);if(r>1.)discard;
 float n=exp(-r*r*9.)*1.25+pow(1.-r,2.4)*.30,d=smoothstep(1.,.86,r)*(.55+.45*r*r);o=sai(vC*mix(n,d,vB));}`],
risco:[CEU+`uniform vec2 uA,uB;out vec2 u;void main(){float t=float(gl_VertexID/2),l=float(gl_VertexID%2)*2.-1.;vec2 v=normalize(uB-uA);u=vec2(t,l);gl_Position=clip(mix(uA,uB,t)+vec2(-v.y,v.x)*l*5.);}`,
FIM+`in vec2 u;uniform float uF;uniform vec3 uMetal;out vec4 o;void main(){float c=pow(1.-u.x,2.2),w=mix(.42,.10,u.x),l=exp(-u.y*u.y/(w*w));o=sai(mix(vec3(1.),uMetal*1.4+.1,u.x)*c*l*uF);}`]
};

/* one context per canvas: the back has everything; the front only the embers that pass before the mask */
function tela(c,quais){
  const g=c.getContext("webgl2",{alpha:true,antialias:false,depth:false,stencil:false,premultipliedAlpha:true,powerPreference:"high-performance"});if(!g)throw Error("no WebGL2");
  const P={};for(const n of quais){const pr=g.createProgram();for(const[i,t]of[[0,g.VERTEX_SHADER],[1,g.FRAGMENT_SHADER]]){const s=g.createShader(t);g.shaderSource(s,V0+PROG[n][i]);g.compileShader(s);if(!g.getShaderParameter(s,g.COMPILE_STATUS)&&!g.isContextLost())throw Error(n+i+": "+g.getShaderInfoLog(s));g.attachShader(pr,s)}
    g.linkProgram(pr);if(!g.getProgramParameter(pr,g.LINK_STATUS)&&!g.isContextLost())throw Error(n+": "+g.getProgramInfoLog(pr));
    const u={};for(let i=0,k=g.getProgramParameter(pr,g.ACTIVE_UNIFORMS);i<k;i++){const a=g.getActiveUniform(pr,i);u[a.name]=[g.getUniformLocation(pr,a.name),a.type]}P[n]={pr,u}}
  g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE);
  const usa=(n,...os)=>{const{pr,u}=P[n];g.useProgram(pr);for(const o of os)for(const k in o){const q=u[k];if(!q)continue;const v=o[k];switch(q[1]){case g.FLOAT:g.uniform1f(q[0],v);break;case g.FLOAT_VEC2:g.uniform2fv(q[0],v);break;case g.FLOAT_VEC3:g.uniform3fv(q[0],v);break;case g.FLOAT_MAT3:g.uniformMatrix3fv(q[0],false,v);break;case g.SAMPLER_2D:g.uniform1i(q[0],v)}}};
  const malha=(...ats)=>{const va=g.createVertexArray();g.bindVertexArray(va);const bs=ats.map(([d,n],i)=>{const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,d,g.DYNAMIC_DRAW);g.enableVertexAttribArray(i);g.vertexAttribPointer(i,n,g.FLOAT,false,0,0);return b});g.bindVertexArray(null);return{va,bs}};
  return{g,usa,malha}}

async function monta(){
  const D=await fetch("fundo/ceu.json").then(r=>{if(!r.ok)throw Error("sky "+r.status);return r.json()});
  const le=s=>{const b=Uint8Array.from(atob(s),c=>c.charCodeAt(0)),v=new DataView(b.buffer),n=b.length/6,d=new Float32Array(n*3),q=new Float32Array(n*4);let sem=7;const al=()=>(sem=sem*16807%2147483647)/2147483647;
    for(let i=0;i<n;i++){const ra=v.getUint16(i*6,true)/65535*2*Math.PI,de=v.getInt16(i*6+2,true)/32767*Math.PI/2;d.set([Math.cos(de)*Math.cos(ra),Math.cos(de)*Math.sin(ra),Math.sin(de)],i*3);q.set([b[i*6+4]/32-1.6,b[i*6+5]/100-.4,al(),al()],i*4)}return{n,d,q}};
  const E=le(D.d),PV=le(D.pavao);
  /* dust: made-up faint stars, just to give the Milky Way body among the real ones */
  const nP=pequeno?1200:3400,PO={d:new Float32Array(nP*3),q:new Float32Array(nP*4)};{let s=7;const al=()=>(s=s*16807%2147483647)/2147483647,P=[-.8677,-.1981,.4560],C=[-.0549,-.8734,-.4838],X=[P[1]*C[2]-P[2]*C[1],P[2]*C[0]-P[0]*C[2],P[0]*C[1]-P[1]*C[0]];
    for(let i=0;i<nP;i++){const l=(al()+al()+al()-1.5)*2.3,b=(al()+al()+al()+al()-2)*(.16+.14*Math.exp(-l*l*2)),v=[0,1,2].map(k=>Math.cos(b)*(Math.cos(l)*C[k]+Math.sin(l)*X[k])+Math.sin(b)*P[k]);PO.d.set(v,i*3);PO.q.set([5.6+al()*2,.2+al()*.9,al(),al()],i*4)}}
  /* Pavo lines, in drawing order */
  const lf=[],lt=[];D.fig.forEach(([a,b],i)=>{lf.push(...PV.d.slice(a*3,a*3+3),...PV.d.slice(b*3,b*3+3));lt.push(i/D.fig.length,(i+1)/D.fig.length)});
  const F=tela(cv,["nevoa","quadro","estrela","fio","brasa","risco"]),N=tela(cf,["brasa"]),g=F.g;
  /* embers: few get close enough to pass in front */
  let sem=99;const al=()=>(sem=sem*16807%2147483647)/2147483647,rs=(n,z0,z1)=>{const r=new Float32Array(n*4);for(let i=0;i<n;i++)r.set([al(),al(),z0+(z1-z0)*al(),al()],i*4);return r};
  const nF=pequeno?14:34,alvos=new Float32Array(MAX*4);
  const mE=F.malha([E.d,3],[E.q,4]),mD=F.malha([PO.d,3],[PO.q,4]),mP=F.malha([PV.d,3],[PV.q,4]),mL=F.malha([new Float32Array(lf),3],[new Float32Array(lt),1]),mB=F.malha([rs(MAX,0,.8),4],[alvos,4]),mF=N.malha([rs(nF,.84,1),4],[new Float32Array(nF*4),4]),vazio=g.createVertexArray();
  const tx=g.createTexture(),fb=g.createFramebuffer();
  /* camera: Pavo in the center, tail along the edge of the fan */
  const nor=v=>{const m=Math.hypot(...v);return v.map(x=>x/m)},vet=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],meio=nor([0,1,2].map(k=>{let s=0;for(let i=0;i<PV.n;i++)s+=PV.d[i*3+k];return s}));
  const cam=gi=>{const n=nor([0,1,2].map(k=>(k===2?1:0)-meio[k]*meio[2])),l=vet(meio,n),c=Math.cos(gi),s=Math.sin(gi),x=l.map((v,k)=>v*c+n[k]*s),y=l.map((v,k)=>-v*s+n[k]*c);return new Float32Array([x[0],y[0],meio[0],x[1],y[1],meio[1],x[2],y[2],meio[2]])};
  const GIRO0=(pequeno?-20:0)*DIR;
  let W=0,H=0,dpr=1,esc=1,pav=[0,0],topo=0,cW=0,cH=0,corte=1,nW=0,nH=0,noite=html.dataset.periodo==="noite"?1:0,uN=noite,tB=40,tR=0,gT=0,des=noite?0:0,vT=[0,0],vA=[0,0],sop=0,pt=[-999,-999],ptA=null,mo=[0,0],moA=[0,0],pulso=0,tercoA=0,risco=null,prox=14,perto=0,raf=0,ant=0,lento=0,fim=0;
  function mede(){if(!palco.offsetWidth)return;W=innerWidth;H=cv.offsetHeight||innerHeight;dpr=Math.min(pequeno?1.6:1.5,devicePixelRatio||1)*corte;
    const w=Math.round(W*dpr),h=Math.round(H*dpr);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
    nW=Math.max(2,Math.round(W/4));nH=Math.max(2,Math.round(H/4));g.bindTexture(g.TEXTURE_2D,tx);g.texImage2D(g.TEXTURE_2D,0,g.RGBA8,nW,nH,0,g.RGBA,g.UNSIGNED_BYTE,null);for(const[k,v]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,k,v);g.bindFramebuffer(g.FRAMEBUFFER,fb);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,tx,0);
    cW=palco.offsetWidth;cH=pequeno?Math.min(palco.offsetHeight,innerHeight):palco.offsetHeight;cf.style.height=cH+"px";const df=dpr*.8;cf.width=Math.round(cW*df);cf.height=Math.round(cH*df);cf.df=df;
    /* Pavo lives in the gap between the greeting and the fan */
    const r=argo.getBoundingClientRect(),aH=r.height,y0=r.top+scrollY;esc=Math.max(aH,H*.62)*(pequeno?.62:.86);topo=palco.getBoundingClientRect().top+scrollY;
    pav=pequeno?[W*.2,y0+aH*.04]:[Math.max(120,r.left+r.width/2-aH*.455),y0+aH*.155];
    const C=cam(GIRO0),ok=[];for(let i=0;i<E.n&&ok.length<MAX*.62;i++){const d=E.d.subarray(i*3,i*3+3),q=[0,1,2].map(k=>C[k]*d[0]+C[k+3]*d[1]+C[k+6]*d[2]);if(q[2]<-.8)continue;const k=2/(1+q[2])*esc,x=pav[0]+q[0]*k,y=pav[1]-q[1]*k;if(x>0&&x<W&&y>0&&y<H)ok.push(i)}
    alvos.fill(0);ok.forEach((e,i)=>{const k=(i*7)%MAX;alvos.set([...E.d.subarray(e*3,e*3+3),1],k*4)});g.bindBuffer(g.ARRAY_BUFFER,mB.bs[1]);g.bufferSubData(g.ARRAY_BUFFER,0,alvos);
    rot.style.left=Math.max(125,pav[0])+"px";rot.style.top=pav[1]-topo+esc*.19+"px";acorda()}
  const aVista=()=>!document.hidden&&window.ARGOS?.view()==="home"&&scrollY<=palco.offsetHeight&&A.fvp>0;
  const solta=()=>{const x=W*(.12+Math.random()*.6),y=topo+Math.random()*H*.22,a=(.18+Math.random()*.32)*(Math.random()<.5?1:-1)+(x>W/2?Math.PI:0),dx=Math.cos(a),dy=Math.abs(Math.sin(a))+.18;risco={x,y,dx,dy,t:0,v:620+Math.random()*420,l:150+Math.random()*170}};
  function rajada(){pulso=1;if(uN>.6&&!risco)solta();acorda()}
  function quadro(ts){raf=0;const vis=W&&aVista();if(!vis){ant=0;return}
    const anda=!calmo.matches;if(ant&&ts-ant<14){raf=requestAnimationFrame(quadro);return}
    const real=ant?ts-ant:16,dt=Math.min(.05,real/1000);if(ant&&anda){lento+=(Math.min(120,real)-lento)*.05;if(lento>42&&corte>.5){corte*=.8;lento=16;ant=0;mede();return}}ant=ts;
    /* the passage takes about five seconds */
    const alvoN=noite;if(uN!==alvoN)uN=anda?(alvoN>uN?Math.min(1,uN+dt/5):Math.max(0,uN-dt/4)):alvoN;
    const n=uN*uN*(3-2*uN),mei=n*(1-n)*4,ter=window.OLHOS?.terco?.()||0;if(ter>.9&&tercoA<=.9)rajada();tercoA=ter;pulso=Math.max(0,pulso-dt*.8);
    if(anda){tB+=dt*p("fbv")*((1-n)+.14*n+2.2*mei+pulso*2.4*(1-n));tR+=dt;gT+=dt}
    const G=GIRO0+(anda?Math.sin(gT*2*Math.PI/170)*7*DIR*p("feg"):0);
    des=n>.93?(anda?Math.min(1,des+dt/3.2):1):Math.max(0,des-dt*1.6);
    for(const i of[0,1]){mo[i]+=(moA[i]-mo[i])*(1-Math.exp(-dt*3.2));vA[i]*=Math.exp(-dt*2.2);vT[i]+=(vA[i]-vT[i])*(1-Math.exp(-dt*4))}sop=Math.min(1,Math.hypot(vT[0],vT[1])/700)*p("fbs");
    const pw=p("fvm"),rola=Math.max(0,1-scrollY/(palco.offsetHeight*.8)),pre=p("fvp");
    const com={uCam:cam(G),uTela:[W,H],uPav:[pav[0],pav[1]],uMouse:anda?[mo[0]*pw,mo[1]*pw]:[0,0],uEsc:esc,uDpr:dpr,uN:n,uT:tB,uR:tR,uBrasa:cor.brasa,uVidro:cor.vidro,uMetal:cor.metal,uSop:sop,uPulso:pulso};
    cv.style.opacity=Math.min(1,rola*rola*Math.min(1,pre));const mais=Math.max(1,pre);
    /* small mist, then the full screen */
    g.bindFramebuffer(g.FRAMEBUFFER,fb);g.viewport(0,0,nW,nH);g.disable(g.BLEND);g.bindVertexArray(vazio);F.usa("nevoa",com,{uDpr:W/nW,uT:tB*.12,uVia:p("fen"),uCalor:p("fbc")*(pequeno?.75:1)});g.drawArrays(g.TRIANGLES,0,3);
    g.bindFramebuffer(g.FRAMEBUFFER,null);g.viewport(0,0,cv.width,cv.height);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);g.enable(g.BLEND);F.usa("quadro",{uTex:0,uF:mais,uS:anda?(ts*.0137)%1:0});g.drawArrays(g.TRIANGLES,0,3);
    if(n>.3){g.bindVertexArray(mE.va);F.usa("estrela",com,{uT:tR,uBri:p("feb")*mais*(pequeno?.7:1),uCint:anda?p("fec"):0,uOuro:0});g.drawArrays(g.POINTS,0,Math.min(E.n,Math.round(E.n*.8*p("feq"))));
      g.bindVertexArray(mD.va);F.usa("estrela",com,{uT:tR,uBri:p("feb")*Math.min(1.4,p("fen"))*mais*.8,uCint:0,uOuro:0});g.drawArrays(g.POINTS,0,Math.min(nP,Math.round(nP*.7*p("feq"))));
      const pa=p("fep");if(pa>0){g.bindVertexArray(mL.va);F.usa("fio",com,{uDes:des,uF:(.34+.5*perto)*pa*mais});g.drawArrays(g.LINES,0,lt.length);g.bindVertexArray(mP.va);F.usa("estrela",com,{uT:tR,uBri:(.6+.5*perto)*pa*mais,uCint:anda?p("fec"):0,uOuro:1});g.drawArrays(g.POINTS,0,PV.n)}}
    g.bindVertexArray(mB.va);const br=(v)=>({...com,uCena:[W,H],uPt:v,uVento:[vT[0]*.06,0],uTam:p("fbt")});F.usa("brasa",br(pt),{uFrente:0});g.drawArrays(g.POINTS,0,Math.min(MAX,Math.round(MAX*.5*p("fbq")*(1-n)+MAX*(mei>.02?1:.16)*n)));
    if(anda&&n>.95&&A.fes>0){prox-=dt*p("fes");if(prox<0&&!risco){solta();prox=16+Math.random()*26}}
    if(risco){const s=risco;s.t+=dt;const k=s.t/.95;if(k>=1)risco=null;else{const L=s.l*Math.min(1,k*3),x=s.x+s.dx*s.v*s.t,y=s.y+s.dy*s.v*s.t;g.bindVertexArray(vazio);F.usa("risco",com,{uA:[x,y],uB:[x-s.dx*L,y-s.dy*L],uF:Math.sin(Math.PI*Math.min(1,k*1.05+.02))*1.1*p("feb")});g.drawArrays(g.TRIANGLE_STRIP,0,4)}}
    /* front */
    const f=N.g;f.viewport(0,0,cf.width,cf.height);f.clearColor(0,0,0,0);f.clear(f.COLOR_BUFFER_BIT);const nf=Math.round(nF*.5*p("fbf")*(1-n*.8));
    if(nf>0){f.bindVertexArray(mF.va);N.usa("brasa",br([pt[0],pt[1]-topo]),{uTela:[cW,cH],uCena:[cW,cH],uDpr:cf.df,uFrente:1});f.drawArrays(f.POINTS,0,Math.min(nF,nf))}cf.style.opacity=Math.min(1,pre);
    if(!FUNDO.ativo){FUNDO.ativo=true}
    fim=ts;if(anda||uN!==noite)raf=requestAnimationFrame(quadro);else ant=0}
  function acorda(){if(!raf)raf=requestAnimationFrame(quadro)}
  /* the pointer blows the embers, and near Pavo the constellation shows itself */
  window.FUNDO.inclina=(x,y)=>{moA=[Math.tanh(x*1.6),Math.tanh(y*1.6)]};
  addEventListener("pointermove",e=>{const x=e.clientX,y=e.clientY,t=performance.now();if(ptA&&t-ptA.t<120&&t>ptA.t){const k=1/Math.max(8,t-ptA.t)*1000;vA[0]+=((x-ptA.x)*k-vA[0])*.3;vA[1]+=((y-ptA.y)*k-vA[1])*.3}ptA={x,y,t};pt=[x,y];if(e.pointerType==="mouse")moA=[(x/innerWidth-.5)*2,(y/innerHeight-.5)*2];
    const c=noite&&A.fep>0&&!e.target.closest?.(".panel,.vm,.ed,.rail")&&Math.hypot(x-pav[0],y+scrollY-pav[1])<esc*.2;perto=c?1:0;rot.classList.toggle("on",!!c&&e.pointerType==="mouse");if(calmo.matches)acorda()},{passive:true});
  html.addEventListener("pointerleave",()=>{moA=[0,0];pt=[-999,-999];perto=0;rot.classList.remove("on")});
  new MutationObserver(()=>{noite=html.dataset.periodo==="noite"?1:0;if(!noite)rot.classList.remove("on");acorda()}).observe(html,{attributes:true,attributeFilter:["data-periodo"]});
  for(const c of[cv,cf])c.addEventListener("webglcontextlost",e=>{e.preventDefault();FUNDO.ativo=false;cancelAnimationFrame(raf);pronto=null;cv.remove();cf.remove();rot.remove()});
  document.body.prepend(cv);palco.append(cf,rot);
  pronto={acorda,rajada};
  new ResizeObserver(mede).observe(palco);new ResizeObserver(mede).observe(argo);addEventListener("resize",mede);
  for(const[a,b]of[[document,"visibilitychange"],[window,"scroll"],[window,"hashchange"]])a.addEventListener(b,acorda,{passive:true});document.addEventListener("click",()=>setTimeout(acorda,30));calmo.addEventListener("change",acorda);
  mede();acorda()}
monta().catch(e=>{console.warn("Living background unavailable:",e&&e.message);cv.remove();cf.remove();rot.remove()});
}
