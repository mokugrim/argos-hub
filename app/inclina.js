/* Phone tilt: turns the 3D mask (and, slightly, the fan and background) as the device moves.
   On phones it starts on; turning it off in the look menu, or denying permission, affects only that device. Strength and direction come from visual.js through INCLINA.poe.
   Claude asks once whether the page may read motion (and reloads it); then the iPhone asks its own question, which only works from a tap.
   In the Claude app the sensor is not available: the mask follows the finger. */
{
const CI="argos-inclina",temToque=matchMedia("(any-pointer:coarse)").matches&&"DeviceOrientationEvent"in window,calmo=matchMedia("(prefers-reduced-motion:reduce)"),deFabrica=matchMedia("(pointer:coarse)").matches;
let estado="off",perm=null,st="",forca=1,lado=-1,ref=null,ant=0,X=0,Y=0,ouvindo=false,espera=0;
const quer=v=>{try{if(v===undefined){const g=localStorage.getItem(CI);return g?g==="1":deFabrica}localStorage.setItem(CI,v?"1":"0")}catch(_){return v===undefined&&deFabrica}};
const TXT={off:"The mask turns as you tilt your phone.",pedindo:"Waiting for your permission…",on:"On for this phone.",toque:"Tap anywhere on the screen to allow the sensor.",
  sem:"The motion sensor is not available here. It does not work in the Claude app; open Argos in Safari.",negado:"Permission was denied. If nothing shows up when you try again, allow motion in the page's permission menu, or close and reopen Argos."};
const I=window.INCLINA={temToque,get ligada(){return estado==="on"||estado==="toque"||estado==="pedindo"},get texto(){return calmo.matches&&estado==="on"?"This phone has \"reduce motion\" turned on, so the mask stays still.":TXT[estado]},
  poe(v){if("m3n"in v)forca=v.m3n/100;if("m3v"in v)lado=v.m3v==="junto"?1:-1},alterna(){I.ligada?desliga():liga()}};
const vai=e=>{estado=e;dispatchEvent(new Event("argos-inclina"))};
const leva=(x,y)=>{window.MASCARA?.inclina?.(x,y);window.OLHOS?.inclina?.(x,y);window.FUNDO?.inclina?.(x,y)};

/* ---- reading: device rotation relative to the resting position, which slowly adapts to how it is held ---- */
const mul=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
const quat=(a,b,g)=>{const m=Math.PI/360,c=Math.cos,s=Math.sin;return mul(mul([c(a*m),0,0,s(a*m)],[c(b*m),s(b*m),0,0]),[c(g*m),0,s(g*m),0])};
function le(e){if(e.beta==null||e.gamma==null)return;clearTimeout(espera);if(estado!=="on")vai("on");
  if(document.hidden)return;const t=performance.now(),dt=ant?Math.min(.25,(t-ant)/1000):0;ant=t;
  const q=quat(e.alpha||0,e.beta,e.gamma);ref||=q;
  let r=mul([ref[0],-ref[1],-ref[2],-ref[3]],q);if(r[0]<0)r=r.map(v=>-v);
  const n=Math.hypot(r[1],r[2],r[3]),k=n>1e-6?2*Math.atan2(n,r[0])/n:0,[wx,wy,wz]=[r[1]*k,r[2]*k,r[3]*k];
  /* from device to screen, which may be in landscape */
  const o=(screen.orientation?.angle??window.orientation??0)*Math.PI/180,c=Math.cos(o),s=Math.sin(o),sx=wx*c-wy*s,sy=wx*s+wy*c;
  /* turning like a steering wheel also counts as turning sideways */
  X=lado*(sy-.6*wz)*forca;Y=lado*sx*forca;leva(X,Y);
  const d=1-Math.exp(-dt/8),sg=ref[0]*q[0]+ref[1]*q[1]+ref[2]*q[2]+ref[3]*q[3]<0?-1:1;ref=ref.map((v,i)=>v+(q[i]*sg-v)*d);const m=Math.hypot(...ref);ref=ref.map(v=>v/m)}
const zera=()=>{ref=null;ant=0};
document.addEventListener("visibilitychange",zera);addEventListener("orientationchange",zera);screen.orientation?.addEventListener?.("change",zera);

function para(){ouvindo=false;clearTimeout(espera);removeEventListener("deviceorientation",le);soltaToque();zera();leva(0,0)}
function desliga(){quer(false);para();vai("off")}
function ouve(){if(!ouvindo){ouvindo=true;zera();addEventListener("deviceorientation",le)}clearTimeout(espera);espera=setTimeout(()=>document.hidden?ouve():vai("sem"),2000)}/* keeps listening: if the sensor wakes up later, it turns on by itself */
/* automatic: when the page opens, without a tap. The iPhone may refuse and ask for a tap */
function sensor(auto){const pede=window.DeviceMotionEvent?.requestPermission;if(!pede){ouve();return}
  let p;try{p=pede.call(DeviceMotionEvent)}catch(e){p=Promise.reject(e)}
  p.then(r=>{if(!quer())return;soltaToque();if(r==="granted")ouve();else{quer(false);vai("negado")}},()=>{if(!quer())return;if(auto){vai("toque");prendeToque()}else vai("sem")})}
const noToque=()=>perm&&st!=="granted"?pedeClaude():sensor(true);let preso=false;
function prendeToque(){if(preso)return;preso=true;for(const t of["touchend","click"])document.addEventListener(t,noToque,true)}
function soltaToque(){preso=false;for(const t of["touchend","click"])document.removeEventListener(t,noToque,true)}
function liga(){quer(true);if(st==="unavailable"){vai("sem");return}vai("pedindo");
  /* already allowed by Claude: calls the iPhone while still inside the tap */
  if(!perm||st==="granted"){sensor(false);return}
  pedeClaude()}
/* Claude's question: if the person allows it, the page reloads */
function pedeClaude(){soltaToque();vai("pedindo");
  Promise.resolve().then(()=>perm.request(["motion"])).catch(()=>{}).then(leEstado).then(()=>{if(!quer()||estado!=="pedindo")return;
    if(st==="unavailable")vai("sem");else if(st==="granted")sensor(true);else{quer(false);vai("negado")}})}
const leEstado=async()=>{try{st=String(await perm.state("motion")||"")}catch(_){}return st};
if(temToque)(async()=>{try{perm=await window.claude?.use("permissions")||null}catch(_){}
  if(perm){await leEstado();if(st==="unavailable"){if(estado!=="off"||quer())vai("sem");return}}
  if(!quer()||estado!=="off")return;
  if(perm&&st==="denied"){quer(false);vai("negado");return}
  /* first time on this device: the question waits for the first tap, so it does not pop up alone */
  if(perm&&st!=="granted"){vai("toque");prendeToque();return}
  sensor(true)})();
}
