/* The Argos 3D mask: takes the place of the flat helmet. It turns to the pointer and is lit with the current look colors.
   visual.js controls it ("3D mask" group) through MASCARA.poe(values).
   If the device cannot open 3D, the flat helmet shows instead. Model: mascara/. */
{
const TRES="https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js";
const elm=document.querySelector(".elm"),img=elm.querySelector("img"),palco=document.getElementById("stage"),cv=document.createElement("canvas");cv.id="cvMasc";
const calmo=matchMedia("(prefers-reduced-motion:reduce)"),pequeno=matchMedia("(max-width:759px)").matches;
/* percentages, as in the controls */
let A={m3g:100,m3s:40,m3i:60,m3f:100,m3d:100,m3e:100,m3t:100,m3c:100,m3a:60,m3p:50,m3o:100,m3j:100},chave="",pronta=null;
const M=window.MASCARA={ativa:false,poe(v){for(const k in A)if(k in v)A[k]=+v[k];const c=["brasa","vidro","olho","metal"].map(f=>v[f]).join()+JSON.stringify(A);if(c!==chave){chave=c;pronta?.luzes()}pronta?.mede()},
  inclina(x,y){incX=x;incY=y;pronta?.acorda()},centro:()=>pronta?.centro()||null};
let incX=0,incY=0;/* turn requested by tilting the phone (inclina.js), in radians */
const desiste=e=>{console.warn("3D mask unavailable, using the flat helmet:",e&&e.message);M.ativa=false;pronta=null;cv.remove();elm.classList.remove("tem3d");img.src=img.dataset.src;window.OLHOS?.liga()};

async function monta(){
  const T=await import(TRES);
  const tam=pequeno?1024:2048,tex=(n,cor)=>new T.TextureLoader().loadAsync(`mascara/${n}.webp`).then(t=>{t.flipY=false;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;if(cor)t.colorSpace=T.SRGBColorSpace;return t});
  const[geo,cor,metal,relevo]=await Promise.all([fetch("mascara/mascara.json").then(r=>{if(!r.ok)throw Error("modelo "+r.status);return r.json()}),tex("cor-"+tam,1),tex("metal-1024"),tex("relevo-"+tam)]);
  const R=new T.WebGLRenderer({canvas:cv,alpha:true,antialias:true,powerPreference:"high-performance"});
  R.toneMapping=T.ACESFilmicToneMapping;R.shadowMap.enabled=!pequeno;R.shadowMap.type=T.PCFSoftShadowMap;
  const cena=new T.Scene(),cam=new T.PerspectiveCamera(24,1,.1,30);cam.position.z=7.2;
  /* ---- model ---- */
  const ler=(s,C)=>new C(Uint8Array.from(atob(s),c=>c.charCodeAt(0)).buffer),G=new T.BufferGeometry(),at=(n,C,q)=>new T.BufferAttribute(ler(geo[n],C),q,true);
  G.setIndex(new T.BufferAttribute(ler(geo.idx,Uint16Array),1));G.setAttribute("position",at("pos",Int16Array,3));G.setAttribute("normal",at("nor",Int16Array,3));G.setAttribute("uv",at("uv",Uint16Array,2));G.setAttribute("tangent",at("tan",Int8Array,4));
  const U={uOlhar:{value:new T.Vector2},uIris:{value:new T.Color},uBrilho:{value:1}};
  const mat=new T.MeshStandardMaterial({map:cor,metalnessMap:metal,roughnessMap:metal,normalMap:relevo,metalness:1,roughness:1,side:T.DoubleSide});
  /* the forehead eye is painted on the model; here it gets a living iris that follows the pointer and uses the app's eye color */
  mat.onBeforeCompile=s=>{Object.assign(s.uniforms,U);
    s.vertexShader=s.vertexShader.replace("#include <common>","#include <common>\nvarying vec3 vP;").replace("#include <begin_vertex>","#include <begin_vertex>\nvP=position;");
    s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vP;uniform vec2 uOlhar;uniform vec3 uIris;uniform float uBrilho;`)
    .replace("#include <map_fragment>",`#include <map_fragment>
vec2 qo=(vP.xy-vec2(0.,.399))/vec2(.112,.047);float oT=vP.z>.1?smoothstep(.0,.12,1.-qo.x*qo.x-abs(qo.y)):0.;
vec2 qi=(vP.xy-vec2(0.,.399)-uOlhar)/.052;float ri=length(qi),an=atan(qi.y,qi.x);
float fio=.72+.28*sin(an*34.+sin(an*7.)*2.);
vec3 iris=mix(mix(uIris,vec3(1.,.8,.35),.35),uIris,smoothstep(.36,.6,ri))*fio*(1.-smoothstep(.72,1.02,ri))*smoothstep(.33,.40,ri);
float ponto=1.-smoothstep(.07,.13,length(qi-vec2(-.24,.28)));
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.012),oT);`)
    .replace("#include <roughnessmap_fragment>","#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.12,oT);")
    .replace("#include <metalnessmap_fragment>","#include <metalnessmap_fragment>\nmetalnessFactor*=1.-oT;")
    .replace("#include <emissivemap_fragment>","#include <emissivemap_fragment>\ntotalEmissiveRadiance+=oT*(iris*uBrilho*.95+vec3(ponto));")};
  const mascara=new T.Mesh(G,mat);mascara.castShadow=mascara.receiveShadow=true;
  const cab=new T.Group();cab.position.y=.1;cab.add(mascara);cena.add(cab);
  /* ---- inside the mask: dark backing and the two eye lights ---- */
  const fundo=new T.Mesh(new T.CircleGeometry(1,48),new T.MeshBasicMaterial({color:0x020303}));fundo.scale.set(.5,.8,1);fundo.position.z=-.2;cab.add(fundo);
  const brasa=(p,f)=>{const n=128,k=document.createElement("canvas");k.width=k.height=n;const g=k.getContext("2d"),q=g.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2);p.forEach(([t,a])=>q.addColorStop(t,`rgba(255,255,255,${a})`));g.fillStyle=q;g.fillRect(0,0,n,n);return new T.CanvasTexture(k)};
  const soma={transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.SrcAlphaFactor,blendDst:T.OneFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor,toneMapped:false};
  const tNucleo=brasa([[0,.95],[.16,.7],[.36,.3],[.62,.08],[1,0]]),tHalo=brasa([[0,.55],[.15,.26],[.45,.07],[1,0]]);
  const olhos=[-1,1].map(s=>{const o=new T.Group();o.position.set(s*.228,-.092,0);
    const luzD=new T.Mesh(new T.PlaneGeometry(.36,.36),new T.MeshBasicMaterial({map:tNucleo,...soma})),cent=new T.Mesh(new T.PlaneGeometry(.1,.1),new T.MeshBasicMaterial({map:tNucleo,...soma}));
    luzD.position.z=-.06;cent.position.z=-.05;
    const halo=new T.Sprite(new T.SpriteMaterial({map:tHalo,...soma,depthTest:false}));halo.scale.setScalar(.95);halo.position.z=.16;halo.renderOrder=5;
    const pt=new T.PointLight(0xffffff,1,1.1,1.6);pt.position.set(-s*.02,-.01,.34);o.add(luzD,cent,halo,pt);cab.add(o);return{luzD,cent,halo,pt}});
  /* ---- lights: right in the accent color, left in the glass color ---- */
  const dir=new T.DirectionalLight(),esq=new T.DirectionalLight(),topo=new T.DirectionalLight(),conD=new T.DirectionalLight(),conE=new T.DirectionalLight();cena.add(dir,esq,topo,conD,conE);topo.position.set(.3,4,4.5);conD.position.set(3.2,2.2,-3.4);conE.position.set(-3.2,2.2,-3.4);
  if(!pequeno){dir.castShadow=true;dir.shadow.mapSize.set(1024,1024);const c=dir.shadow.camera;c.left=c.bottom=-1.3;c.right=c.top=1.3;c.near=1;c.far=11;dir.shadow.bias=-.0012;dir.shadow.normalBias=.012;dir.shadow.radius=5}
  /* metal needs something to reflect: a dark studio with light panels in the same colors */
  const est=new T.Scene(),painel=(w,h,x,y,z)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({side:T.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);est.add(m);return m};
  const pD=painel(2.6,7,5,.6,2),pE=painel(2.6,7,-5,.6,2),pT=painel(5,1.6,0,5,3.4),pcD=painel(1,7,3.6,1,-4),pcE=painel(1,7,-3.6,1,-4),pB=painel(6,1.2,0,-5,2);
  const quarto=new T.Mesh(new T.SphereGeometry(9,24,16),new T.MeshBasicMaterial({side:T.BackSide}));est.add(quarto);
  const pm=new T.PMREMGenerator(R);let alvo=null,refaz=true;
  const tom=(f,h)=>{const c=new T.Color(window.ED_TOM?window.ED_TOM(f,h):h),m=Math.max(c.r,c.g,c.b,.001);return c.multiplyScalar(1/m).lerp(new T.Color(1,1,1),.06)};
  function luzes(){refaz=true;acorda()}
  function acende(){refaz=false;const p=k=>A[k]/100,F=p("m3f"),cD=tom("brasa","#ff7a1f"),cE=tom("vidro","#1c8a80"),cO=tom("olho","#ff8228"),br=new T.Color("#ffe6c4");
    const D=F*p("m3d"),L=F*p("m3e"),C=F*p("m3c"),K=F*p("m3t"),an=.45+p("m3a")*1.5;/* angle from the front, in radians */
    dir.position.set(Math.sin(an)*5,1.7,Math.cos(an)*5);esq.position.set(-Math.sin(an)*5,1.1,Math.cos(an)*5);
    dir.color.copy(cD);dir.intensity=3*D;esq.color.copy(cE);esq.intensity=2.9*L;topo.color.copy(br);topo.intensity=.75*K;conD.color.copy(cD);conD.intensity=6*C;conE.color.copy(cE);conE.intensity=6*C;
    for(const[m,x]of[[pD,1],[pE,-1]]){m.position.set(x*Math.sin(an)*5.4,.6,Math.cos(an)*5.4);m.lookAt(0,0,0)}
    pD.material.color.copy(cD).multiplyScalar(4.6*D);pE.material.color.copy(cE).multiplyScalar(4.4*L);pcD.material.color.copy(cD).multiplyScalar(9*C);pcE.material.color.copy(cE).multiplyScalar(9*C);pT.material.color.copy(br).multiplyScalar(2.4*K);
    pB.material.color.copy(cE).multiplyScalar(.35*L);quarto.material.color.copy(cE).lerp(cD,.4).multiplyScalar(.018*F);
    const novo=pm.fromScene(est,.02);cena.environment=novo.texture;alvo?.dispose();alvo=novo;
    /* the metal follows the look's metal color: gold by default, silver, copper... */
    const me=new T.Color(window.ED_TOM?window.ED_TOM("metal","#dcb26a"):"#dcb26a"),b=new T.Color("#dcb26a"),q=(a,c)=>Math.min(3,Math.max(.25,a/c));mat.color.setRGB(q(me.r,b.r),q(me.g,b.g),q(me.b,b.b));
    mat.roughness=1.5-p("m3p");U.uIris.value.copy(cO);
    for(const o of olhos){o.luzD.material.color.copy(cO);o.cent.material.color.copy(cO).lerp(new T.Color("#fff0c8"),.65);o.halo.material.color.copy(cO);o.pt.color.copy(cO)}}
  /* ---- movement ---- */
  let alvX=0,alvY=0,x=0,y=0,ix=0,iy=0,ant=0,raf=0,visto=false,lento=0,corte=1,tam0="";const meio={x:0,y:0};
  const aponta=(px,py)=>{const r=cv.getBoundingClientRect();alvX=Math.max(-1,Math.min(1,(px-r.left-r.width/2)/(innerWidth*.5)));alvY=Math.max(-1,Math.min(1,(py-r.top-r.height*.47)/(innerHeight*.55)));acorda()};
  addEventListener("pointermove",e=>aponta(e.clientX,e.clientY),{passive:true});
  document.documentElement.addEventListener("pointerleave",()=>{alvX=alvY=0;acorda()});
  addEventListener("pointerup",e=>{if(e.pointerType!=="mouse"){alvX=alvY=0;acorda()}},{passive:true});
  function mede(){const w=cv.offsetWidth,h=cv.offsetHeight;if(!w)return;const s=e=>+getComputedStyle(e).scale||1,z=Math.min(Math.min(2,devicePixelRatio||1)*Math.max(.5,s(elm.parentElement)*s(elm)),1900/h)*corte,k=[w,h,z.toFixed(2)].join();if(k===tam0)return;tam0=k;
    R.setPixelRatio(z);R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();acorda()}
  const aVista=()=>!document.hidden&&window.ARGOS?.view()==="home"&&scrollY<=palco.offsetHeight;
  function quadro(ts){raf=0;if(!aVista()){ant=0;return}
    const dt=ant?Math.min(.1,(ts-ant)/1000):.016,anda=!calmo.matches,ocio=anda?A.m3i/100:0;
    /* idle and only breathing: half the frames are enough */
    const perto=Math.abs(alvX-x)+Math.abs(alvY-y)+Math.abs(incX-ix)+Math.abs(incY-iy)<.004;if(ant&&perto&&ts-ant<30&&!refaz&&!clarao()){raf=requestAnimationFrame(quadro);return}
    if(ant&&!perto&&!refaz){lento+=(Math.min(120,ts-ant)-lento)*.06;if(lento>42&&corte>.55){corte*=.8;lento=16;tam0="";mede()}}
    ant=ts;if(refaz)acende();
    if(anda){const k=1-Math.exp(-dt/(.03+(A.m3s/100)**1.6*1.1));const m=window.OLHOS?.mira?.();const X=m?(m.x-.5)*1.4:alvX,Y=m?(m.y-.7)*1.4:alvY;x+=(X-x)*k;y+=(Y-y)*k;const ki=1-Math.exp(-dt/(.04+A.m3s/100*.16));ix+=(incX-ix)*ki;iy+=(incY-iy)*ki}
    const g=A.m3g/100,t=ts/1000,gira=(v,m)=>m*Math.tanh(v/m),ry=x*.56*g+gira(ix,.85)+Math.sin(t*.55)*.075*ocio,rx=y*.34*g+gira(iy,.5)+Math.sin(t*.83+1)*.028*ocio;cab.rotation.set(rx,ry,-x*.05*g+Math.sin(t*.4)*.012*ocio);cab.position.y=.1+Math.sin(t*.9)*.014*ocio;
    const c=clarao(),v=anda?1+Math.sin(t*2.1)*.06+Math.sin(t*5.3)*.03:1,O=A.m3o/100*v,J=A.m3j/100*v;
    for(const o of olhos){o.luzD.material.opacity=Math.min(1,O);o.cent.material.opacity=Math.min(1,O*1.1);o.cent.scale.setScalar(.8+.35*O+.5*c);o.luzD.scale.setScalar(.75+.3*O+.4*c);o.halo.material.opacity=Math.min(1,.42*O+.4*c);o.halo.scale.setScalar(.8+.25*O+.5*c);o.pt.intensity=.3*J*(1+2.4*c)}
    U.uOlhar.value.set(Math.max(-1,Math.min(1,(anda?alvX*1.6+incX*3:0)))*.034,-Math.max(-1,Math.min(1,(anda?alvY*1.4+incY*3:0)))*.012);U.uBrilho.value=.55+.45*A.m3o/100+1.6*c;
    R.render(cena,cam);
    if(!visto){visto=true;M.ativa=true;elm.classList.add("pronta");window.OLHOS?.liga()}
    if(anda&&(ocio||!perto||c))raf=requestAnimationFrame(quadro);else ant=0}
  const clarao=()=>calmo.matches?0:window.OLHOS?.terco?.()||0;
  function acorda(){if(!raf)raf=requestAnimationFrame(quadro)}
  const ponto=new T.Vector3;
  elm.append(cv);elm.classList.add("tem3d");
  pronta={luzes,mede,acorda,centro(){const r=cv.getBoundingClientRect();ponto.set(0,.399,.24);cab.localToWorld(ponto).project(cam);return{x:r.left+(ponto.x+1)/2*r.width,y:r.top+(1-ponto.y)/2*r.height}}};
  M.acorda=acorda;
  cv.addEventListener("webglcontextlost",e=>{e.preventDefault()});cv.addEventListener("webglcontextrestored",()=>{alvo=null;luzes()});
  new ResizeObserver(mede).observe(elm);document.addEventListener("visibilitychange",acorda);addEventListener("scroll",acorda,{passive:true});addEventListener("hashchange",acorda);document.addEventListener("click",()=>setTimeout(acorda,30));calmo.addEventListener("change",acorda);
  mede();luzes()}
monta().catch(desiste);
}
