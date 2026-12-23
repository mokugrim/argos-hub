/* The Argos look menu: button in the top right corner and the full editor.
   It also switches colors at 6 am and 6 pm by the device clock.
   While the look is the original one, tema-fixo.css applies and nothing is written over it. */
{
/* default look: one base, with day colors and night colors */
const ESCOLHA={geral:{"tit":"Uncial Antiqua","et":116,"lt":0.02,"caixa":"uppercase","txt":"Exo 2","ex":105,"go":65,"vb":28,"vs":186,"gq":223,"ga":145,"aura":25,"so":33,"cs":47,"cg":110,"bo":60,"bl":1.5,"raio":36,"marca":"circulo","fs":70,"fl":95,"plx":59,"m3n":49,"m3v":"junto","m3g":53,"m3s":50,"m3t":103,"m3c":114,"m3o":174,"m3j":70,"fvp":114,"fvm":17,"fbq":28,"fbt":40,"fbv":64,"fbs":51,"fbf":0,"fbc":32,"feq":25,"feb":68,"fen":50,"fep":28,"feg":400,"brilho":97,"card":82,"capa":"1","es":98,"ey":-4,"hs":114,"esC":116,"hsC":125},dia:{},noite:{"fundo":"#000000","vidro":"#2a7b9d","brasa":"#ff0059","olho":"#ff0059","feito":"#e35f72"}};
const NOITE_DE=18,DIA_DE=6;/* hours on the viewer's clock */
const TOK={"k0":[4,16,15,1,"fundo"],"k1":[10,29,29,1,"fundo"],"k2":[15,42,42,1,"fundo"],"k3":[23,58,57,1,"vidro"],"k4":[246,236,217,1,"texto"],"k5":[181,191,178,1,"texto"],"k6":[139,156,147,1,"texto"],"k7":[220,178,106,1,"metal"],"k8":[247,223,168,1,"metal"],"k9":[138,95,42,1,"metal"],"k10":[255,122,31,1,"brasa"],"k11":[255,176,103,1,"brasa"],"k12":[255,122,31,0.15,"brasa"],"k13":[95,227,200,1,"feito"],"k14":[255,122,102,1,""],"k15":[220,178,106,0.17,"metal"],"k16":[220,178,106,0.36,"metal"],"k17":[38,92,90,0.4,"vidro.g"],"k18":[8,26,26,0.62,"fundo.g"],"k19":[86,38,10,0.4,"brasa.q"],"k20":[27,10,0,1,"sbrasa"],"k21":[22,118,116,0.5,"vidro.a"],"k22":[214,82,14,0.46,"brasa.a"],"k23":[220,178,106,0.1,"metal"],"k24":[214,82,14,0.5,"brasa.a"],"k25":[98,60,190,0.46,".a"],"k26":[24,140,120,0.42,"vidro.a"],"k27":[196,140,48,0.36,"metal.a"],"k28":[3,13,13,0.94,"fundo"],"k29":[3,13,13,0.7,"fundo"],"k30":[255,122,31,0.3,"brasa"],"k31":[4,16,15,0.92,"fundo"],"k32":[0,8,8,0.42,"fundo"],"k33":[247,223,168,0.62,"metal"],"k34":[95,227,200,0.16,"feito"],"k35":[255,140,60,0.6,"brasa"],"k36":[255,215,154,1,"brasa"],"k37":[255,154,63,1,"brasa"],"k38":[232,95,12,1,"brasa"],"k39":[42,15,0,1,"sbrasa"],"k40":[20,54,51,1,"vidro"],"k41":[10,31,30,1,"fundo"],"k42":[4,18,18,0.45,"fundo"],"k43":[249,228,180,1,"metal"],"k44":[217,168,86,1,"metal"],"k45":[35,19,0,1,"smetal"],"k46":[3,16,16,0.58,"fundo"],"k47":[255,150,60,0.42,"brasa"],"k48":[255,110,20,0.18,"brasa"],"k49":[165,251,232,1,"feito"],"k50":[37,183,156,1,"feito"],"k51":[255,132,40,0.42,"brasa.a"],"k52":[24,130,124,0.26,"vidro.a"],"k53":[4,20,19,1,"fundo"],"k54":[29,85,82,1,"vidro"],"k55":[6,25,26,1,"fundo"],"k56":[3,15,15,0.72,"fundo"],"k57":[2,16,16,1,"fundo"],"k58":[3,16,16,0.5,"fundo"],"k59":[255,150,60,0.4,"brasa"],"k60":[255,110,20,0.12,"brasa"],"k61":[3,16,16,0.46,"fundo"],"k62":[255,122,31,0.2,"brasa"],"k63":[3,16,16,0.4,"fundo"],"k64":[3,16,16,0.6,"fundo"],"k65":[3,18,18,0.6,"fundo"],"k66":[2,12,12,0.92,"fundo"],"k67":[3,16,16,0.7,"fundo"],"k68":[28,138,128,1,"vidro"],"k69":[16,49,48,1,"vidro"],"k70":[7,24,23,1,"fundo"],"k71":[42,21,8,1,"brasa"],"k72":[0,8,8,0.55,"fundo"],"k73":[6,24,23,1,"fundo"],"k74":[10,35,34,1,"fundo"],"k75":[18,64,61,1,"vidro"],"k76":[10,39,38,1,"fundo"],"k77":[95,227,200,0.1,"feito"],"k78":[169,207,198,1,"feito"],"k79":[95,227,200,0.18,"feito"],"k80":[3,16,16,0.66,"fundo"],"k81":[3,18,18,0.72,"fundo"],"k82":[255,122,31,0.05,"brasa"],"k83":[207,192,255,1,""],"k84":[130,100,240,0.2,""],"k85":[1,8,8,0.62,"fundo"],"k86":[15,51,49,1,"vidro"],"k87":[7,26,26,1,"fundo"],"k88":[43,20,7,1,"brasa"],"k89":[2,12,12,0.55,"fundo"],"k90":[11,38,37,1,"fundo"],"k91":[13,43,42,1,"fundo"],"k92":[220,178,106,0.14,"metal"],"k93":[58,52,150,0.62,".a"],"k94":[220,178,106,0.22,"metal"],"k95":[4,14,20,0.66,"fundo"],"k96":[221,211,194,1,"texto"],"k97":[255,161,92,1,"brasa"],"k98":[255,122,31,0.14,"brasa"],"k99":[255,90,20,0.1,"brasa"],"k100":[194,65,12,1,"brasa"],"k101":[26,13,4,1,"sbrasa"],"k102":[255,122,31,0.35,"brasa"],"k103":[255,122,31,0.28,"brasa"],"k104":[255,122,31,0.22,"brasa"],"k105":[255,122,31,0.06,"brasa"],"k106":[255,122,31,0.55,"brasa"],"k107":[255,122,31,0.5,"brasa"],"k108":[255,122,31,0.45,"brasa"],"k109":[255,122,31,0.25,"brasa"],"k110":[255,122,31,0.4,"brasa"]},F={"t":["Marcellus","Cinzel","Cinzel Decorative","Forum","Italiana","Cormorant Garamond","Almendra","Metamorphous","Uncial Antiqua","Caesar Dressing","Limelight","Poiret One","Federo","Gruppo","Orbitron","Michroma","Syncopate","Unica One","Audiowide"],"x":["Albert Sans","Plus Jakarta Sans","Outfit","Sora","Manrope","Figtree","Urbanist","Exo 2","Rajdhani","Chakra Petch","Alegreya Sans","EB Garamond","Spectral","Cormorant Garamond"],"w":{"Marcellus":[400],"Cinzel":[400,500,600,700,800,900],"Cinzel Decorative":[400,700,900],"Forum":[400],"Italiana":[400],"Cormorant Garamond":[300,400,500,600,700],"Almendra":[400,700],"Metamorphous":[400],"Uncial Antiqua":[400],"Caesar Dressing":[400],"Limelight":[400],"Poiret One":[400],"Federo":[400],"Gruppo":[400],"Orbitron":[400,500,600,700,800,900],"Michroma":[400],"Syncopate":[400,700],"Unica One":[400],"Audiowide":[400],"Albert Sans":[300,400,500,600,700,800,900],"Plus Jakarta Sans":[300,400,500,600,700,800],"Outfit":[300,400,500,600,700,800,900],"Sora":[300,400,500,600,700,800],"Manrope":[300,400,500,600,700,800],"Figtree":[300,400,500,600,700,800,900],"Urbanist":[300,400,500,600,700,800,900],"Exo 2":[300,400,500,600,700,800,900],"Rajdhani":[300,400,500,600,700],"Chakra Petch":[300,400,500,600,700],"Alegreya Sans":[300,400,500,700,800,900],"EB Garamond":[400,500,600,700,800],"Spectral":[300,400,500,600,700,800]}},html=document.documentElement,CH="argos-visual";
const BASE={fundo:"#04100f",vidro:"#1d5552",metal:"#dcb26a",brasa:"#ff7a1f",olho:"#ff7a1f",feito:"#5fe3c8",texto:"#f6ecd9"};
/* ---- color: shifts each tone of a family in OKLCH, keeping its distance from the base color ---- */
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),toHex=c=>"#"+c.map(v=>Math.round(v).toString(16).padStart(2,"0")).join("");
const lin=v=>(v/=255)<=.04045?v/12.92:((v+.055)/1.055)**2.4,gam=v=>255*Math.min(1,Math.max(0,v<=.0031308?v*12.92:1.055*v**(1/2.4)-.055));
function lch(c){const[r,g,b]=c.map(lin),l=Math.cbrt(.4122214708*r+.5363325363*g+.0514459929*b),m=Math.cbrt(.2119034982*r+.6806995451*g+.1073969566*b),s=Math.cbrt(.0883024619*r+.2817188376*g+.6299787005*b);
  const A=1.9779984951*l-2.428592205*m+.4505937099*s,B=.0259040371*l+.7827717662*m-.808675766*s;return[.2104542553*l+.793617785*m-.0040720468*s,Math.hypot(A,B),Math.atan2(B,A)]}
function rgb([L,C,h]){const A=C*Math.cos(h),B=C*Math.sin(h),l=(L+.3963377774*A+.2158037573*B)**3,m=(L-.1055613458*A-.0638541728*B)**3,s=(L-.0894841775*A-1.291485548*B)**3;
  return[4.0767416621*l-3.3077115913*m+.2309699292*s,-1.2684380046*l+2.6097574011*m-.3413193965*s,-.0041960863*l-.7034186147*m+1.707614701*s].map(gam)}
function tom(fam,c){const n=E[fam],b=BASE[fam];if(!n||n===b)return c;const N=lch(hx(n)),O=lch(hx(b)),x=lch(c);
  const L=x[0]<=O[0]?x[0]*N[0]/O[0]:1-(1-x[0])*(1-N[0])/(1-O[0]);return rgb([Math.min(1,L),Math.min(.37,x[1]*Math.min(4,N[1]/Math.max(.004,O[1]))),x[2]+N[2]-O[2]])}
window.ED_TOM=(f,h)=>toHex(tom(f,hx(h)));
const lum=h=>{const[r,g,b]=hx(h).map(lin);return .2126*r+.7152*g+.0722*b},contraste=(a,b)=>{const x=lum(a),y=lum(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)};

/* ---- frames ---- */
const CANTO={deco:"M1 38V13L13 1h25|M6 26V15l9-9h11M1 20h5M20 1v5|M11 15l4-4 4 4-4 4z",linha:"M1 34V1h33||",grega:"M1 39V1h38|M7 39V7h26v14H15v-7h10|",asa:"M1 39C1 18 18 1 39 1|M6 39C6 22 22 6 39 6M12 39C12 26 26 12 39 12|M7 11l4-4 4 4-4 4z",ponta:"M1 38V1h37|M1 26 26 1M1 18 18 1M1 10 10 1|"};
/* with rounding, the frame follows the panel curve: all concentric with its corner (which sits 5px inside) */
const CURVOS=["deco","linha","grega"],ladoC=(cs,b)=>E.raio>8&&CURVOS.includes(E.canto)?Math.max(cs,E.raio+b+4):cs;
function curvo(k,cs,b){const u=40/cs,e=b*u,R=E.raio*u;if(R<9||!CURVOS.includes(k))return CANTO[k];
  const c=Math.min(e+R,36),n=x=>+x.toFixed(2),i=Math.min(e+3,c-3),arco=(x,y)=>`M${n(x)} ${n(y)}V${n(c)}A${n(c-x)} ${n(c-x)} 0 0 1 ${n(c)} ${n(x)}H${n(y)}`,h=n(Math.min(3.4,3.6*u)),d=n(c-(c-i)*.7071+h+1.2);
  if(k==="linha")return arco(1,39)+"||";
  const t=n(1+(c-1)*.2929),v=n(i+(c-i)*.2929),laco=`M1 ${n(c)}H${n(i)}M${n(c)} 1V${n(i)}`;
  return k==="deco"?`${arco(1,39)}|${arco(i,Math.min(c+2,39))}${laco}|M${n(d-h)} ${d}l${h}-${h} ${h} ${h}-${h} ${h}z`:`${arco(1,39)}|${arco(i,39)}${arco(i+3.5,Math.min(c+2,39))}${laco}M${t} ${t}L${v} ${v}|`}
function canto(k,g,cs,bo){const[a,b,c]=curvo(k,cs,bo).split("|"),m=ED_TOM("metal","#dcb26a"),q=ED_TOM("metal","#f7dfa8");const p=`<path d='${a}' stroke-width='${1.6*g}'/>`+(b?`<path d='${b}' stroke-width='${g}'/>`:"")+(c?`<path d='${c}' fill='${q}' stroke='none'/>`:"");
  return`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120' fill='none' stroke='${m}'>`+["1 0 0 1 0 0","-1 0 0 1 120 0","1 0 0 -1 0 120","-1 0 0 -1 120 120"].map(t=>`<g transform='matrix(${t})'>${p}</g>`).join("")+"</svg>").replace(/'/g,"%27")}")`}

/* ---- controls: [id, name, type, default, ...] ---- */
const s=(id,n,d,min,max,st,un,v)=>({id,n,t:"s",d,min,max,st,un:un||"",v}),pc=(id,n,d,min,max,v)=>({id,n,t:"s",d,min,max,st:1,un:"%",v,p:1}),cor=(id,n)=>({id,n,t:"c",d:BASE[id]}),op=(id,n,d,o,v)=>({id,n,t:"o",d,o,v}),fo=(id,n,d,l,v)=>({id,n,t:"f",d,l,v});
const G=[
["Colors",[cor("fundo","Background"),cor("vidro","Glass"),cor("metal","Metal and frames"),cor("brasa","Accent"),cor("olho","Open eyes"),cor("feito","Done and closed eyes"),cor("texto","Text")]],
["Fonts",[fo("tit","Titles","Marcellus",F.t,"--tit"),pc("et","Title size",100,70,150,"--et"),s("pt","Title weight",400,300,900,100,"","--pt"),s("lt","Letter spacing",-.005,-.05,.2,.005,"em","--lt"),op("caixa","Title case","none",[["none","Normal"],["uppercase","UPPERCASE"]],"--caixa"),fo("txt","Text","Albert Sans",F.x,"--txt"),pc("ex","Text size",100,85,130,"--ex")]],
["Glass and gradients",[pc("go","Panel opacity",100,0,220),s("vb","Blur",20,0,60,1,"px","--vb"),pc("vs","Saturation through the glass",135,50,300,"--vs"),pc("gq","Warmth in the gradient",100,0,240),s("ga","Gradient direction",155,0,360,5,"°","--ga"),pc("aura","Colored background lights",100,0,200),pc("so","Shadow",100,0,250,"--so"),pc("grao","Grain",0,0,40,"--grao")]],
["Frames and shapes",[op("canto","Corners","deco",[["deco","Art deco"],["grega","Greek"],["asa","Arches"],["ponta","Rays"],["linha","Line"],["nada","No corners"]]),s("cs","Corner size",40,16,110,1,"px","--cs"),pc("cg","Corner thickness",100,50,300),pc("bo","Border glow",100,0,100,"--bo"),s("bl","Border thickness",1,0,5,.5,"px","--bl"),s("raio","Roundness",4,0,36,1,"px","--raio"),op("botao","Buttons","lamina",[["lamina","Blade"],["chanfro","Bevel"],["reto","Square"],["capsula","Pill"]]),op("marca","Task checkboxes","losango",[["losango","Diamond"],["circulo","Circle"],["quadrado","Square"]]),op("orna","Numbers and ornaments","losango",[["losango","Diamond"],["circulo","Circle"],["quadrado","Square"]])]],
["Fan and scene",[s("fh","Rotate hue",0,-180,180,1,"°","--fh"),pc("fs","Saturation",100,0,220,"--fs"),pc("fl","Light",100,30,180,"--fl"),pc("oe","Mask presence",100,0,100,"--oe"),pc("ol","Fan presence",100,0,100,"--ol"),pc("of","Fan behind the other screens",17,0,80,"--of"),pc("plx","Depth when the mouse moves",100,0,500,"--plx")]],
["3D mask",[pc("m3n","Phone: how far it turns when tilted",100,0,300),op("m3v","Phone: when tilted, the mask","voce",[["voce","Looks at you"],["junto","Follows along"]]),pc("m3g","How far it turns to the mouse",100,0,250),pc("m3s","Turn smoothness",40,0,100),pc("m3i","Idle movement",60,0,300),
 pc("m3f","Overall light",100,0,300),pc("m3d","Right light (accent color)",100,0,300),pc("m3e","Left light (glass color)",100,0,300),pc("m3t","Front light",100,0,300),pc("m3c","Rim light",100,0,300),pc("m3a","Lights: front to sides",60,0,100),pc("m3p","Metal polish",50,0,100),
 pc("m3o","Eye glow",100,0,200),pc("m3j","Eye light on the face",100,0,400)]],
["Living background",[pc("fvp","Background presence",100,0,150),pc("fvm","Depth when the mouse moves",100,0,300),
 pc("fbq","Day: number of embers",100,0,200),pc("fbt","Day: ember size",100,40,220),pc("fbv","Day: speed",100,0,300),pc("fbs","Day: how much the mouse blows",100,0,250),pc("fbf","Day: embers in front of the mask",100,0,200),pc("fbc","Day: smoke and heat",100,0,250),
 pc("feq","Night: number of stars",100,10,160),pc("feb","Night: star brightness",100,20,220),pc("fec","Night: twinkle",100,0,250),pc("fen","Night: Milky Way",100,0,250),pc("fep","Night: Pavo constellation",100,0,250),pc("feg","Night: sky rotation",100,0,400),pc("fes","Night: shooting stars",100,0,500)]],
["Eyes on the fan",[pc("iris","Iris size",100,50,150),pc("brilho","Glow",100,0,240),pc("segue","How much they follow the mouse",100,0,170),pc("pisca","Blink rate",100,0,600),pc("faisca","Sparks",100,0,300)]],
["Spacing and sizes",[pc("mg","Side margin",100,20,500,"--mg"),pc("vao","Space between panels",100,20,250,"--vao"),pc("ce","Home column width",100,75,125,"--ce"),s("topo","Menu height",72,52,120,1,"px","--topoU"),pc("card","Card size",100,65,190,"--card"),op("capa","Cover shape","4/5",[["4/5","Portrait"],["1","Square"],["4/3","Landscape"],["16/9","Cinema"]],"--capa")]]
];
/* size and position of the helmet (h), the fan (l) and the whole; phones have their own (ending in C), because the screen is different.
   They are not in the editor list: the "Mask and fan" bar changes them */
const PECAS=[["es","ex_","ey"],["hs","hx_","hy"],["ls","lx_","ly"]].flatMap(([t,x,y])=>["","C"].flatMap(c=>[
 pc(t+c,"Size",t+c==="esC"?83:100,30,220,"--"+t+c),s(x+c,"Sideways",0,-70,70,.5,"%","--"+x+c),s(y+c,"Height",y+c==="eyC"?-12:0,-70,70,.5,"%","--"+y+c)]));
const C=Object.fromEntries([...G.flatMap(g=>g[1]),...PECAS].map(c=>[c.id,c])),PAD=Object.fromEntries(Object.values(C).map(c=>[c.id,c.d]));
const PRONTO=[
["Obsidian & Silver",{fundo:"#07080c",vidro:"#343c4c",metal:"#c6ced9",brasa:"#8fb8ff",olho:"#a9d0ff",feito:"#d5dbe6",texto:"#eef1f6",fs:35,fl:105,tit:"Cinzel",canto:"linha",botao:"chanfro"}],
["Wine & Copper",{fundo:"#14060b",vidro:"#6a2338",metal:"#e0946a",brasa:"#ff5a3c",olho:"#ffb03b",feito:"#f2b8a0",texto:"#f8e8e0",fs:70,tit:"Forum",canto:"asa",marca:"circulo",botao:"capsula",raio:14}],
["Lapis Lazuli",{fundo:"#050a1f",vidro:"#23429a",metal:"#e6bd5c",brasa:"#ffb021",olho:"#ffcf4a",feito:"#7fc4ff",texto:"#f1efe4",fs:115,tit:"Cinzel Decorative",canto:"grega",gq:60}],
["Neon Olympus",{fundo:"#0a0616",vidro:"#4a2b9c",metal:"#c79bff",brasa:"#ff3d9a",olho:"#3df5ff",feito:"#5ff7c9",texto:"#f4eefe",fs:150,fl:108,tit:"Orbitron",txt:"Exo 2",et:86,canto:"ponta",botao:"chanfro",aura:150,brilho:170}]
];
/* base for the ready-made themes: default helmet size, neutral frames and type */
const TEMA0={...ESCOLHA.geral,et:100,lt:-.005,caixa:"none",go:100,vb:20,vs:135,gq:100,ga:155,aura:100,so:100,cs:40,cg:100,bo:100,bl:1,raio:4,marca:"losango"};
const MEDIDAS=[...G.find(g=>g[0]==="3D mask")[1].map(c=>c.id),...G.find(g=>g[0]==="Living background")[1].map(c=>c.id),"ex","mg","vao","ce","topo","card","capa",...PECAS.map(c=>c.id)];/* sizes the person adjusted stay when the theme changes */


/* ---- fan feathers: a green and gold image. When the glass or metal color is not the original, a color matrix moves
   green to the glass tone and gold to the metal tone; original colors stay untouched ---- */
const PENA=[12,55,45],OURO=[150,113,66],matriz=document.createElementNS("http://www.w3.org/2000/svg","feColorMatrix");
{const n=x=>document.createElementNS("http://www.w3.org/2000/svg",x),v=n("svg"),f=n("filter");v.setAttribute("width","0");v.setAttribute("height","0");v.setAttribute("aria-hidden","true");v.style.position="absolute";
  f.id="penas";for(const[k,x]of[["x","0"],["y","0"],["width","1"],["height","1"],["color-interpolation-filters","sRGB"]])f.setAttribute(k,x);f.append(matriz);v.append(f);document.body.append(v)}
function penas(){
  if(E.vidro===BASE.vidro&&E.metal===BASE.metal){html.style.removeProperty("--penas");return}
  /* the feather takes the exact glass color; lightness only follows in part, so the fan stays behind the mask */
  const V=lch(hx(E.vidro)),V0=lch(hx(BASE.vidro)),P0=lch(PENA),pena=E.vidro===BASE.vidro?PENA:rgb([Math.min(.55,P0[0]*Math.sqrt(V[0]/V0[0])),Math.min(.13,P0[1]*Math.min(2,V[1]/V0[1])),V[2]]);
  /* identity + (new color - old color) along the direction where only that color exists: neither affects the other, nor the grays */
  const cruz=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],m=[[1,0,0],[0,1,0],[0,0,1]];
  for(const[de,para,outra]of[[PENA,pena,OURO],[OURO,tom("metal",OURO),PENA]]){const n=cruz([1,1,1],outra),d=n.reduce((s,x,i)=>s+x*de[i],0);for(let i=0;i<3;i++)for(let j=0;j<3;j++)m[i][j]+=(para[i]-de[i])*n[j]/d}
  matriz.setAttribute("values",m.map(l=>l.map(x=>x.toFixed(4)).join(" ")+" 0 0").join(" ")+" 0 0 0 1 0");
  html.style.setProperty("--penas","url(#penas)")}

/* ---- apply ---- */
let modo="auto",per="dia",N={dia:{},noite:{}},E={...PAD},desf=[],ref=[],firme="",versoes=[],bd=null,lado="esq",alvo=null;
const limpa=o=>{const r={};if(!o)return r;for(const k in C){const c=C[k],v=o[k];if(v===undefined||v===c.d)continue;if(c.t==="s"){const n=+v;if(Number.isFinite(n))r[k]=Math.min(c.max,Math.max(c.min,n))}else if(c.t==="c"){if(/^#[0-9a-f]{6}$/i.test(v))r[k]=v.toLowerCase()}else if(c.t==="o"){if(c.o.some(x=>x[0]===v))r[k]=v}else if(nomeOk(v))r[k]=v}return r};
const nomeOk=v=>typeof v==="string"&&/^[\p{L}\p{N} ]{2,40}$/u.test(v),dif=()=>limpa(E);
const carr=new Map();
function fonte(f){if(carr.has(f))return carr.get(f);const w=F.w[f],u=x=>"https://fonts.googleapis.com/css2?family="+encodeURIComponent(f).replace(/%20/g,"+")+x+"&display=swap";
  const p=new Promise(ok=>{const L=document.createElement("link");L.rel="stylesheet";L.href=u(w?(w.length>1||w[0]!==400?":wght@"+w.join(";"):""):"");L.onload=()=>ok(true);L.onerror=()=>{L.remove();carr.delete(f);ok(false)};document.head.append(L)});carr.set(f,p);return p}
function calcula(){const o={};
  for(const[k,[r,g,b,a,fam]]of Object.entries(TOK)){const[f,x]=fam.split(".");let c=[r,g,b],al=a;
    if(f==="sbrasa")c=lum(E.brasa)>.2?c:[255,250,242];else if(f==="smetal")c=lum(E.metal)>.2?c:[255,250,242];else if(f)c=tom(f,c);
    if(x==="g")al*=E.go/100;if(x==="q")al*=E.go/100*E.gq/100;if(x==="a")al*=E.aura/100;
    o["--"+k]=`rgba(${c.map(Math.round)},${Math.min(1,al).toFixed(3)})`}
  for(const c of Object.values(C)){if(!c.v)continue;const v=E[c.id];o[c.v]=c.t==="f"?`"${v}",${c.id==="tit"?"Georgia,serif":"system-ui,sans-serif"}`:c.p?String(v/100):v+(c.un==="°"?"deg":c.un||"")}
  const l1=ladoC(E.cs,5),l2=ladoC(E.cs*.75,1),mo=(l,b)=>E.canto==="nada"?"none":canto(E.canto,E.cg/100,l,b);
  return Object.assign(o,{"--raio2":E.raio*.75+"px","--cs":l1+"px","--cs2":l2+"px","--canto":mo(l1,5),"--canto2":mo(l2,1)})}
const original=()=>meu?true:JSON.stringify(estado())===FIRME0;
function aplica(){
  const st=html.style,o=original()?{}:calcula();
  for(const k of aplica.v||Object.keys(calcula()))if(!(k in o))st.removeProperty(k);
  for(const k in o)st.setProperty(k,o[k]);aplica.v=Object.keys(o);
  for(const id of["tit","txt"])if(E[id]!==ESCOLHA.geral[id])fonte(E[id]);
  html.dataset.botao=E.botao;html.dataset.marca=E.marca;html.dataset.orna=E.orna;
  const m=document.querySelector("meta[name=theme-color]");if(m)m.content=ED_TOM("fundo","#04100f");
  penas();
  window.MASCARA?.poe(E);window.INCLINA?.poe(E);window.FUNDO?.poe(E);
  if(window.OLHOS){for(const k of["iris","brilho","segue","pisca","faisca"])OLHOS.cfg[k]=E[k]/100;const k=E.olho+E.feito;if(k!==aplica.k){aplica.k=k;OLHOS.refaz()}else OLHOS.liga();
    /* a bigger piece needs eyes drawn with more dots */const t=PECAS.map(c=>c.un==="%"&&c.p?E[c.id]:"").join();if(t!==aplica.t){aplica.t=t;clearTimeout(aplica.r);aplica.r=setTimeout(OLHOS.mede,200)}}
}
/* ready for the next opening: the <head> applies it before the screen appears */
function prepara(){try{if(firme===FIRME0&&modo==="auto"){localStorage.removeItem(CH+"-pronto");return}
  const x=JSON.parse(firme),g=E,r={modo};for(const p of["dia","noite"]){E={...PAD,...x.geral,...x[p]};r[p]={css:firme===FIRME0?"":Object.entries(calcula()).map(([k,v])=>k+":"+v).join(";"),ds:{botao:E.botao,marca:E.marca,orna:E.orna}}}E=g;localStorage.setItem(CH+"-pronto",JSON.stringify(r))}catch(_){}}
let quadro=0;const pinta=()=>{if(!quadro)quadro=requestAnimationFrame(()=>{quadro=0;aplica()})};
/* only colors change with the time; the rest applies all day */
const parte=(o,cores)=>Object.fromEntries(Object.entries(o).filter(([k])=>(C[k].t==="c")===cores));
const estado=()=>arruma({geral:dif(),...N,[per]:dif()});
const arruma=x=>({geral:parte(limpa(x&&x.geral),false),dia:parte(limpa(x&&x.dia),true),noite:parte(limpa(x&&x.noite),true)});
/* ---- size and position belong to each kind of screen: "pc" and "cel" (phone) have their own records (visual/tamanho-pc and visual/tamanho-cel).
   visual/atual keeps only what applies to both, so changing or resetting one never erases the other ---- */
const TAM={pc:PECAS.filter(c=>!c.id.endsWith("C")).map(c=>c.id),cel:PECAS.filter(c=>c.id.endsWith("C")).map(c=>c.id)},LADOS=["pc","cel"],eTam=k=>TAM.pc.includes(k)||TAM.cel.includes(k);
const celular=matchMedia("(max-width:759px)"),aqui=()=>celular.matches?"cel":"pc",outro=()=>celular.matches?"pc":"cel";
const pega=(d,o)=>Object.fromEntries(TAM[d].map(k=>[k,o[k]])),semTam=e=>({...e,geral:Object.fromEntries(Object.entries(e.geral).filter(([k])=>!eTam(k)))});
/* saved whole (completo:1): if an update adds a control, its missing value comes from ESCOLHA, not from the factory */
const cheio=(e,tam)=>{const cor=k=>C[k].t==="c",f=(q,o)=>Object.fromEntries(Object.keys(C).filter(k=>q(k)&&(tam||!eTam(k))).map(k=>[k,o[k]??C[k].d]));return{geral:f(k=>!cor(k),e.geral),dia:f(cor,e.dia),noite:f(cor,e.noite)}};
const leEst=v=>{const x=v.estado;return arruma(v.completo?{geral:{...ESCOLHA.geral,...x.geral},dia:{...ESCOLHA.dia,...x.dia},noite:{...ESCOLHA.noite,...x.noite}}:x)};
let DEF=null,defAt="";/* the person's saved default; without it, ESCOLHA applies */
const tamS={pc:{v:null,at:""},cel:{v:null,at:""}},leg={pc:null,cel:null};
const tamDe=d=>tamS[d].v||leg[d]||pega(d,{...PAD,...DEF.geral});
const limpaTam=(d,v)=>{const p=pega(d,{...PAD,...DEF.geral}),o=pega(d,{...p,...v});return pega(d,{...PAD,...limpa(o)})};
/* old format: sizes used to live inside visual/atual */
const legado=v=>{if(!v.completo&&v.estado)for(const d of LADOS)if(TAM[d].some(k=>v.estado.geral&&v.estado.geral[k]!==undefined))leg[d]=pega(d,{...PAD,...limpa(v.estado.geral)})};
const comTam=e=>({...e,geral:{...e.geral,...tamDe("pc"),...tamDe("cel")}});
const poeEstado=x=>{const e=arruma(x);N={dia:e.dia,noite:e.noite};E={...PAD,...e.geral,...N[per]};pinta();mostra()};
const padrao=()=>({...PAD,...DEF.geral,...DEF[per]});
const noPadrao=()=>({...DEF,geral:{...DEF.geral,...pega(outro(),E)}}),voltaPadrao=()=>{poeEstado(noPadrao());confirma()};
DEF=arruma(ESCOLHA);const FIRME0=JSON.stringify(DEF);let meu=null;
const daHora=()=>{const h=new Date().getHours();return h>=NOITE_DE||h<DIA_DE?"noite":"dia"};
function troca(p,suave){if(p===per)return;N[per]=parte(dif(),true);per=p;E={...PAD,...parte(dif(),false),...N[p]};html.dataset.periodo=p;const f=()=>{aplica();mostra()};
  if(suave&&document.startViewTransition&&!document.hidden&&!matchMedia("(prefers-reduced-motion:reduce)").matches)document.startViewTransition(f);else f()}
const relogio=()=>{if(modo==="auto")troca(daHora(),true)};
/* confirmed change: goes into undo and is saved */
function confirma(){const j=JSON.stringify(estado());if(j===firme)return;desf.push(firme);if(desf.length>80)desf.shift();ref=[];firme=j;guarda();barra()}
function poe(o){E={...PAD,...limpa(o),...pega(outro(),E)};pinta();mostra()}
/* only writes what changed, each thing in its record. What applies to both devices waits for the first real read of the database:
   writing before that would erase changes made on another device */
let salvo="",leu=false,sujo=false;const pend=new Map(),loc=(k,v)=>{try{localStorage.setItem(CH+k,JSON.stringify(v))}catch(_){}},comum=()=>JSON.stringify([cheio(JSON.parse(firme)),modo]);
let tG=0;function manda(doc,v){pend.set(doc,v);clearTimeout(tG);tG=setTimeout(()=>{if(!bd)return;for(const[k,x]of pend)bd.doc("visual/"+k).set(x).catch(()=>dizer("Could not save to the database. The look was kept on this device only."));pend.clear()},900)}
function guardaTam(d){const v=pega(d,JSON.parse(firme).geral);for(const k in v)v[k]??=C[k].d;tamS[d]={v,at:new Date().toISOString()};loc("-tam-"+d,tamS[d]);manda("tamanho-"+d,tamS[d])}
function guarda(){for(const d of LADOS)if(JSON.stringify(pega(d,{...PAD,...JSON.parse(firme).geral}))!==JSON.stringify(tamDe(d)))guardaTam(d);
  if(comum()!==salvo){if(!leu)sujo=true;else{salvo=comum();localAt=new Date().toISOString();const d={estado:JSON.parse(salvo)[0],completo:1,modo,at:localAt};loc("",d);manda("atual",d)}}
  prepara()}

/* ---- panel ---- */
const el=(t,a={},...f)=>{const e=document.createElement(t);for(const[k,v]of Object.entries(a))k.startsWith("on")?e.addEventListener(k.slice(2),v):k==="class"?e.className=v:e.setAttribute(k,v);e.append(...f);return e};
const UI={},P=el("aside",{class:"ed",id:"ed","aria-label":"All look settings",hidden:""});
const vis=a=>{P.hidden=!a;html.classList.toggle("ed-on",a);html.classList.remove("ed-3d");if(a)P.querySelector("summary").focus({preventScroll:true})};
const poeLado=l=>{lado=l;html.classList.toggle("ed-dir",l==="dir");try{localStorage.setItem(CH+"-lado",l)}catch(_){}};
const fmtV=c=>c.st<.01?(+E[c.id]).toFixed(3)+" "+c.un:String(E[c.id])+c.un;
function linha(c){
  const volta=el("button",{class:"ed-volta",type:"button",title:"Back to default","aria-label":`Reset ${c.n} to default`,onclick:()=>{E[c.id]=padrao()[c.id];pinta();mostra();confirma()}},"↺");
  let corpo,mostraC;const cab=el("span",{class:"ed-n",id:"edl-"+c.id},c.n);
  if(c.t==="s"){const r=el("input",{type:"range",min:c.min,max:c.max,step:c.st,"aria-labelledby":"edl-"+c.id}),o=el("output");r.addEventListener("input",()=>{E[c.id]=+r.value;o.textContent=fmtV(c);volta.hidden=E[c.id]===padrao()[c.id];enche();pinta()});r.addEventListener("change",confirma);
    const enche=()=>r.style.setProperty("--p",(r.value-c.min)/(c.max-c.min)*100+"%");corpo=[el("div",{class:"ed-cab"},cab,volta,o),r];mostraC=()=>{r.value=E[c.id];o.textContent=fmtV(c);r.setAttribute("aria-valuetext",fmtV(c));enche()}}
  if(c.t==="c"){const p=el("input",{type:"color","aria-labelledby":"edl-"+c.id}),t=el("input",{type:"text",class:"ed-hex",maxlength:7,spellcheck:"false","aria-label":c.n+", color code"});
    p.addEventListener("input",()=>{E[c.id]=p.value;t.value=p.value;volta.hidden=p.value===padrao()[c.id];pinta();aviso()});p.addEventListener("change",confirma);
    t.addEventListener("change",()=>{const v="#"+t.value.trim().replace(/^#/,"").toLowerCase();if(/^#[0-9a-f]{6}$/.test(v)){E[c.id]=v;pinta();confirma()}mostra()});
    corpo=[el("div",{class:"ed-cor"},p,cab,volta,t)];mostraC=()=>{p.value=t.value=E[c.id]}}
  if(c.t==="o"){const B=c.o.map(([v,n])=>el("button",{type:"button","data-v":v,onclick:()=>{E[c.id]=v;pinta();mostra();confirma()}},n));corpo=[el("div",{class:"ed-cab"},cab,volta),el("div",{class:"ed-op",role:"group","aria-labelledby":"edl-"+c.id},...B)];mostraC=()=>B.forEach(b=>b.setAttribute("aria-pressed",b.dataset.v===E[c.id]))}
  if(c.t==="f"){const B=c.l.map(f=>el("button",{type:"button","data-v":f,style:`font-family:"${f}"`,onclick:()=>{E[c.id]=f;pinta();mostra();confirma()}},f)),L=el("div",{class:"ed-fo",role:"group","aria-labelledby":"edl-"+c.id},...B);
    const o=el("input",{type:"text",placeholder:"Another Google Font","aria-label":`${c.n}: name of another Google Font`,maxlength:40}),m=el("small",{role:"status"});
    const usa=async()=>{const v=o.value.trim().replace(/\s+/g," ");if(!v)return;if(!nomeOk(v)){m.textContent="Write just the font name.";return}m.textContent="Searching…";const ok=await fonte(v);if(!ok){m.textContent=`Could not find "${v}". Copy the name as it appears on Google Fonts.`;return}m.textContent="";E[c.id]=v;pinta();mostra();confirma()};
    const f=el("form",{class:"ed-fx",onsubmit:e=>{e.preventDefault();usa()}},o,el("button",{class:"ed-b"},"Use"));
    const at=el("b");corpo=[el("div",{class:"ed-cab"},cab,volta,at),L,f,m];mostraC=()=>{at.textContent=E[c.id];at.style.fontFamily=`"${E[c.id]}"`;B.forEach(b=>b.setAttribute("aria-pressed",b.dataset.v===E[c.id]));o.value=c.l.includes(E[c.id])?"":E[c.id]}}
  UI[c.id]=()=>{mostraC();volta.hidden=E[c.id]===padrao()[c.id]};
  return el("div",{class:"ed-l"},...corpo)}
const mostra=()=>{for(const k in UI)UI[k]();aviso()};
const av=el("p",{class:"ed-av",role:"status"});
function aviso(){const L=[];if(contraste(E.texto,E.fundo)<4.5)L.push("The text is hard to read on this background.");if(contraste(E.metal,E.fundo)<3)L.push("Titles and frames almost vanish on this background.");av.textContent=L.join(" ");av.hidden=!L.length}
const bD=el("button",{class:"ed-b",type:"button",onclick:()=>anda(desf,ref)},"Undo"),bR=el("button",{class:"ed-b",type:"button",onclick:()=>anda(ref,desf)},"Redo");
function anda(de,pra){if(!de.length)return;pra.push(firme);firme=de.pop();poeEstado(JSON.parse(firme));guarda();barra()}
const bC=el("button",{class:"ed-b",type:"button",title:"Hold to see your default look"},"Hold: default"),bZ=el("button",{class:"ed-b",type:"button",onclick:voltaPadrao},"Reset all");
function barra(){bD.disabled=mD.disabled=!desf.length;bR.disabled=!ref.length;bZ.disabled=bC.disabled=mZ.disabled=firme===JSON.stringify(arruma(noPadrao()))}
const compara=on=>{if(on&&!meu){meu=E;E=padrao();aplica()}else if(!on&&meu){E=meu;meu=null;aplica()}};
bC.addEventListener("pointerdown",e=>{bC.setPointerCapture(e.pointerId);compara(true)});for(const k of["pointerup","pointercancel","blur"])bC.addEventListener(k,()=>compara(false));
bC.addEventListener("keydown",e=>{if(e.key===" "||e.key==="Enter"){e.preventDefault();compara(true)}});bC.addEventListener("keyup",()=>compara(false));
const amostra=o=>{const a={...PAD,...o};return el("span",{class:"ed-am","aria-hidden":"true"},...["fundo","vidro","metal","brasa","olho"].map(k=>el("i",{style:`background:${a[k]}`})))};
/* random within limits that stay readable */
function sorteia(){const r=(a,b)=>a+Math.random()*(b-a),um=l=>l[Math.random()*l.length|0],h=r(0,6.28),q=h+um([2.2,2.6,3.14,3.7,4.1]),c=(L,C,x)=>toHex(rgb([L,C,x]));
  poeEstado(temaE({fundo:c(r(.13,.19),r(.015,.045),h),vidro:c(r(.36,.46),r(.05,.12),h+r(-.3,.3)),metal:c(r(.76,.86),r(.03,.13),um([1.5,q,h])),brasa:c(r(.70,.80),r(.14,.20),q),olho:c(r(.74,.86),r(.12,.19),q+r(-.5,.5)),feito:c(.84,.12,h+r(-.6,.6)),texto:c(.95,.02,um([1.5,h])),
    tit:um(F.t),canto:um(C.canto.o)[0],botao:um(C.botao.o)[0],marca:um(C.marca.o)[0],raio:um([0,2,4,8,16,24]),ga:Math.round(r(0,72))*5,gq:Math.round(r(40,200)),aura:Math.round(r(70,170))}));confirma()}
/* versions */
const lista=el("div",{class:"ed-vs"}),nomeI=el("input",{type:"text",maxlength:60,placeholder:"Look name","aria-label":"Look name"}),onde=el("p",{class:"ed-nota",role:"status"});
const locV=()=>{try{localStorage.setItem(CH+"-versoes",JSON.stringify(versoes))}catch(_){}};
function desenhaV(){lista.replaceChildren(...versoes.map(v=>{const x=el("button",{class:"ed-x",type:"button","aria-label":"Delete "+v.nome,title:"Delete"},"×");x.addEventListener("click",()=>{if(!x.dataset.ok){x.dataset.ok="1";x.textContent="Delete?";setTimeout(()=>{if(x.isConnected){delete x.dataset.ok;x.textContent="×"}},3000);return}if(bd)bd.doc("visuais/"+v.id).delete().catch(()=>dizer("Could not delete it now."));else{versoes=versoes.filter(y=>y!==v);locV();desenhaV()}});
  return el("div",{class:"ed-v"},el("button",{type:"button",class:"ed-va",onclick:()=>{poe(v.ajustes);confirma()}},amostra(limpa(v.ajustes)),el("span",{},String(v.nome))),x)}))}
const dizer=t=>{onde.textContent=t};
async function guardaV(e){e.preventDefault();const v={id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),nome:nomeI.value.trim()||"Look "+(versoes.length+1),ajustes:dif(),at:new Date().toISOString()};
  if(bd){try{await bd.doc("visuais/"+v.id).set(v)}catch(_){dizer("Could not save. Try again.");return}}else{versoes.unshift(v);locV();desenhaV()}
  nomeI.value="";dizer(`"${v.nome}" guardada.`)}
const botoesHora=()=>[["auto","Automatic"],["dia","Always day"],["noite","Always night"]].map(([v,n])=>el("button",{type:"button","data-v":v,onclick:()=>{modo=v;troca(v==="auto"?daHora():v,true);hora();guarda()}},n)),BH=botoesHora().map(b=>(b.textContent=b.textContent.replace("Always day","Day").replace("Always night","Night"),b)),MH=botoesHora(),hN=el("p",{class:"ed-nota"});
function hora(){for(const b of[...BH,...MH])b.setAttribute("aria-pressed",b.dataset.v===modo);const q=per==="dia"?"day":"night";hN.textContent=`You are in the ${q} colors. Changing a color here only affects those.`;mN.textContent=`Changes only the ${q} colors.`}
setInterval(()=>{relogio();hora()},20000);document.addEventListener("visibilitychange",()=>{relogio();hora()});
/* ---- save as default: keeps it in the account and copies the values, so they can become the default in the code too ---- */
const pT=el("h3",{role:"status"}),pM=el("small",{}),pV=el("textarea",{readonly:"",rows:"3","aria-label":"Look settings"}),pN=el("small",{});
const copia=()=>{pV.focus({preventScroll:true});pV.select();const velho=()=>{try{return document.execCommand("copy")}catch(_){return false}};let p;try{p=navigator.clipboard.writeText(pV.value)}catch(_){p=Promise.reject()}
  return p.then(()=>true,velho).then(ok=>{pM.textContent=ok?"The settings were copied. To change the factory default too, paste them to your AI assistant.":"The browser did not allow copying. Select the text below, copy it and paste it to your AI assistant."})};
const pX=el("button",{type:"button",class:"vm-b vm-pri",onclick:()=>fechaP()},"Close"),RP=el("div",{class:"vm pad",id:"pad",role:"dialog","aria-label":"My default",hidden:""},pT,pM,pV,el("div",{class:"mv-b"},el("button",{type:"button",class:"vm-b",onclick:copia},"Copy again"),pX));
let deOnde=null;const fechaP=()=>{RP.hidden=true;if(deOnde&&deOnde.checkVisibility())deOnde.focus();else botao().focus()};
RP.addEventListener("keydown",e=>{e.stopPropagation();if(e.key==="Escape"){e.preventDefault();fechaP()}});
let defLido;const defPronto=new Promise(ok=>defLido=ok);
function bPad(k){return el("button",{type:"button",class:k,onclick:e=>salvaPadrao(e.currentTarget)},"Save as default")}
async function salvaPadrao(b){confirma();deOnde=b;const d=aqui(),nome=d==="cel"?"celular":"computador",e=JSON.parse(firme),monta=()=>arruma({...e,geral:{...e.geral,...pega(outro(),{...PAD,...DEF.geral})}});
  const texto=()=>`Argos default, saved on a ${nome}: `+JSON.stringify({aparelho:nome,modo,animacoes:anV,...monta()});
  pV.value=texto();pT.textContent="Saving…";RP.hidden=false;const cop=copia();pX.focus({preventScroll:true});
  /* the other device's default comes from the database: without reading it, writing could erase it */
  const ok=await Promise.race([defPronto,new Promise(f=>setTimeout(()=>f(false),10000))]);
  DEF=monta();defAt=new Date().toISOString();const v={estado:cheio(DEF,true),completo:1,at:defAt};loc("-padrao",v);if(!tamS[d].at)guardaTam(d);let certo=false;
  if(ok&&bd)try{await bd.doc("visual/padrao").set(v);certo=true}catch(_){}
  await cop;if(pV.value!==texto()){pV.value=texto();copia()}
  pT.textContent=certo?`Default for ${nome} salvo`:"Default saved on this device only, no database access";mostra();barra()}
/* assembly */
/* turn by tilting the phone: only on touch screens; the choice belongs to this device (inclina.js) */
const bInc=k=>{if(!window.INCLINA?.temToque)return[];const b=el("button",{type:"button",class:k,onclick:()=>INCLINA.alterna()}),t=el("small",{class:"vm-inc",role:"status"}),m=()=>{b.textContent=INCLINA.ligada?"Stop turning when the phone tilts":"Turn when the phone tilts";t.textContent=INCLINA.texto};addEventListener("argos-inclina",m);m();return[b,t]};
let S3=null,S4=null;const tam3d=()=>[["ed-so-pc",""],["ed-so-cel","C"]].map(([k,c])=>el("div",{class:k},linha({...C["hs"+c],n:"Mask size"}),linha({...C["es"+c],n:"Mask and fan size"})));
const abre3d=(qual=S3)=>{menu(false);if(window.ARGOS.view()!=="home")document.querySelector("#nav .nb").click();scrollTo(0,0);for(const d of P.querySelectorAll(".ed-s"))d.open=d===qual;vis(true);html.classList.add("ed-3d");qual.scrollIntoView({block:"start"})};
const secao=(n,aberta,...f)=>{const d=el("details",{class:"ed-s"},el("summary",{},n),el("div",{class:"ed-c"},...f));d.open=aberta;return d};
for(const k of["mousedown","keydown"])P.addEventListener(k,e=>{if(e.key!=="Escape")e.stopPropagation()});
P.append(el("header",{class:"ed-h"},el("b",{},"Look settings"),el("button",{class:"ed-b",type:"button",onclick:()=>poeLado(lado==="esq"?"dir":"esq")},"Switch sides"),el("button",{class:"ed-b",type:"button",onclick:()=>{vis(false);botao().focus()}},"Close")),
 el("div",{class:"ed-barra"},bD,bR,bC,bZ,bPad("ed-b ed-pri ed-larga")),av,
 el("div",{class:"ed-hora"},el("div",{class:"ed-op",role:"group","aria-label":"Colors by time"},...BH),hN),
 el("div",{class:"ed-rol"},
  ...G.map((g,k)=>{const d=secao(g[0],k===0,...(g[0]==="Fan and scene"?[el("button",{class:"ed-b",type:"button",onclick:()=>{vis(false);mover(true)}},"Change size and position")]:[]),...(g[0]==="3D mask"?[...bInc("ed-b"),...tam3d()]:[]),...g[1].map(linha));if(g[0]==="3D mask")S3=d;if(g[0]==="Living background")S4=d;if(g[0]==="Fonts")d.addEventListener("toggle",()=>{if(d.open)for(const f of[...F.t,...F.x])fonte(f)});return d}),
  secao("My saved looks",true,el("form",{class:"ed-fx",onsubmit:guardaV},nomeI,el("button",{class:"ed-b ed-pri"},"Save")),lista,el("button",{class:"ed-b",type:"button",onclick:sorteia},"Random look"),onde)));
/* ---- top right menu ---- */
const svg=()=>{const s=document.createElementNS("http://www.w3.org/2000/svg","svg"),u=document.createElementNS("http://www.w3.org/2000/svg","use");s.setAttribute("class","i");s.setAttribute("aria-hidden","true");u.setAttribute("href","#i-visual");s.append(u);return s};
const B1=document.getElementById("railVisual"),B2=el("button",{class:"vm-cel",type:"button","aria-label":"App look"},svg()),botao=()=>B1.offsetParent?B1:B2;
const M=el("div",{class:"vm",id:"vm",role:"dialog","aria-label":"App look",hidden:""});
for(const b of[B1,B2]){b.setAttribute("aria-haspopup","dialog");b.setAttribute("aria-expanded","false");b.addEventListener("click",()=>menu(M.hidden))}
function menu(a,foco){if(a===!M.hidden)return;M.hidden=!a;for(const b of[B1,B2])b.setAttribute("aria-expanded",a);if(a){vis(false);mover(false);mostra();hora();M.scrollTop=0;M.focus({preventScroll:true})}else if(foco)botao().focus()}
document.addEventListener("pointerdown",e=>{if(!M.hidden&&!M.contains(e.target)&&!RP.contains(e.target)&&!B1.contains(e.target)&&!B2.contains(e.target))menu(false)});
document.addEventListener("keydown",e=>{if(e.key!=="Escape")return;if(!M.hidden){e.stopPropagation();e.preventDefault();menu(false,true)}else if(!V.hidden){e.stopPropagation();e.preventDefault();mover(false,true)}else if(!P.hidden&&P.contains(document.activeElement)){e.stopPropagation();vis(false);botao().focus()}},true);
/* themes: apply to day and night; adjusted sizes stay */
const medidas=()=>Object.fromEntries(MEDIDAS.map(k=>[k,E[k]]));
const temaE=o=>o?{geral:{...TEMA0,...parte(limpa(o),false),...medidas()},dia:parte(limpa(o),true),noite:parte(limpa(o),true)}:{...ESCOLHA,geral:{...ESCOLHA.geral,...medidas()}};
const TB=[["Argos",null],...PRONTO].map(([n,o])=>{const b=el("button",{type:"button",onclick:()=>{poeEstado(temaE(o));confirma()}},el("span",{class:"vm-am","aria-hidden":"true"},...(o?["fundo","vidro","metal","brasa"].map(k=>o[k]):["#04100f","#1d5552","#dcb26a","#ff7a1f","#2a7b9d","#ff0059"]).map(c=>el("i",{style:"background:"+c}))),n);b.tema=o;return b});
/* accent: the attention color and the open eyes go together */
const DEST=[["Orange","#ff7a1f"],["Pink","#ff0059"],["Red","#ff4438"],["Gold","#ffc02e"],["Green","#2fd68a"],["Blue","#4aa3ff"],["Violet","#a77bff"]],dest=(c,ok)=>{E.brasa=E.olho=c;pinta();mostra();if(ok)confirma()};
const DB=DEST.map(([n,c])=>el("button",{type:"button",class:"vm-cor",title:n,"aria-label":n,"data-c":c,style:"--c:"+c,onclick:()=>dest(c,true)})),DI=el("input",{type:"color","aria-label":"Another accent color",title:"Another color"});
DI.addEventListener("input",()=>dest(DI.value));DI.addEventListener("change",confirma);
const mN=el("small",{}),desl=[["ex","Text size"],["go","Panel opacity"],["raio","Rounded corners"]].map(([id,n])=>{const c=C[id],r=el("input",{type:"range",min:c.min,max:c.max,step:c.st,"aria-label":n}),o=el("output");
  const m=()=>{r.value=E[id];o.textContent=fmtV(c);r.setAttribute("aria-valuetext",fmtV(c));r.style.setProperty("--p",(r.value-c.min)/(c.max-c.min)*100+"%")};
  r.addEventListener("input",()=>{E[id]=+r.value;m();pinta()});r.addEventListener("change",()=>{mostra();confirma()});UI["m-"+id]=m;return el("label",{class:"vm-l"},el("span",{},n,o),r)});
UI["m-tema"]=()=>{const j=JSON.stringify(estado());TB.forEach(b=>b.setAttribute("aria-pressed",JSON.stringify(arruma(temaE(b.tema)))===j))};
UI["m-dest"]=()=>{DB.forEach(b=>b.setAttribute("aria-pressed",b.dataset.c===E.brasa));DI.value=E.brasa};
const mD=el("button",{type:"button",class:"vm-b",onclick:()=>anda(desf,ref)},"Undo"),mZ=el("button",{type:"button",class:"vm-b",onclick:voltaPadrao},"Back to default");
const bloco=(t,...f)=>{const id="vm-"+t.replace(/\W/g,"");return el("section",{role:"group","aria-labelledby":id},el("h3",{id},t),...f)};
/* animations: the strength applies to all devices and is separate from themes and from "Back to default" */
const CA="argos-animacao",DA={leve:"Just the essentials, for every day.",forte:"Effects everywhere, with fewer sparks.",epica:"Everything at full power."};let anAt="",anV="epica";
const AN=[["leve","Subtle"],["forte","Strong"],["epica","Epic"]].map(([v,n])=>el("button",{type:"button","data-v":v,onclick:e=>{poeAn(v);anAt=new Date().toISOString();try{localStorage.setItem(CA+"-em",anAt)}catch(_){}if(bd)bd.doc("visual/animacao").set({nivel:v,at:anAt}).catch(()=>dizer("Could not save to the database. The strength was kept on this device only."));window.VIDA?.amostra(e.currentTarget)}},n)),AD=el("small",{});
function poeAn(v){if(!DA[v])v="epica";anV=v;try{localStorage.setItem(CA,v)}catch(_){}window.VIDA?.nivel(v);AN.forEach(b=>b.setAttribute("aria-pressed",b.dataset.v===v));AD.textContent=matchMedia("(prefers-reduced-motion:reduce)").matches?"This device has \"reduce motion\" turned on, so nothing animates.":DA[v]}
{let v="epica";try{v=localStorage.getItem(CA)||v;anAt=localStorage.getItem(CA+"-em")||""}catch(_){}poeAn(v)}
M.tabIndex=-1;M.append(el("header",{},el("h2",{},"Look"),el("button",{type:"button",class:"vm-x","aria-label":"Close",onclick:()=>menu(false,true)},"×")),
 bloco("Colors by time",el("div",{class:"vm-seg"},...MH)),
 bloco("Theme",el("div",{class:"vm-t"},...TB,el("button",{type:"button",class:"vm-sorte",onclick:sorteia},"Surprise me"))),
 bloco("Accent color",el("div",{class:"vm-cs"},...DB,DI),mN),
 bloco("3D mask",...bInc("vm-b vm-tudo"),el("button",{type:"button",class:"vm-b vm-tudo",onclick:()=>abre3d()},"Adjust light, size and turn")),
 bloco("Living background",el("button",{type:"button",class:"vm-b vm-tudo",onclick:()=>abre3d(S4)},"Adjust embers and stars")),
 bloco("Mask and fan",el("button",{type:"button",class:"vm-b vm-tudo",onclick:()=>{menu(false);mover(true)}},"Change size and position")),
 bloco("Animations",el("div",{class:"vm-seg"},...AN),AD),
 el("section",{},...desl),
 bloco("My default",bPad("vm-b vm-tudo"),pN),
 el("footer",{},mD,mZ,el("button",{type:"button",class:"vm-b vm-pri",onclick:()=>{menu(false);vis(true)}},"Adjust everything")));
document.querySelector(".main").append(B2);document.body.append(P,M,RP);

/* ---- mask and fan bar: drag on the screen, with controls for fine tuning ---- */
const argo=document.getElementById("argo"),K={e:["es","ex_","ey"],h:["hs","hx_","hy"],l:["ls","lx_","ly"]};
let peca="e";const ids=()=>K[peca].map(k=>k+(celular.matches?"C":"")),prende=(id,v)=>{const c=C[id];return Math.min(c.max,Math.max(c.min,Math.round(v/c.st)*c.st))};
const camada=el("div",{class:"mv-camada",hidden:"","aria-hidden":"true"});document.getElementById("stage").append(camada);
const PB=[["e","Both"],["h","Mask"],["l","Fan"]].map(([v,n])=>el("button",{type:"button","data-v":v,onclick:()=>{peca=v;mostra()}},n));
const PL=["Size","Sideways","Height"].map((n,i)=>{const r=el("input",{type:"range","aria-label":n}),o=el("output");
  const m=()=>{const c=C[ids()[i]];r.min=c.min;r.max=c.max;r.step=c.st;/* height: to the right goes up */const v=i===2?-E[c.id]:E[c.id];r.value=v;const t=String(v||0).replace(".",",")+"%";o.textContent=t;r.setAttribute("aria-valuetext",t);r.style.setProperty("--p",(v-c.min)/(c.max-c.min)*100+"%")};
  r.addEventListener("input",()=>{E[ids()[i]]=i===2?-r.value||0:+r.value;m();pinta()});r.addEventListener("change",()=>{mostra();confirma()});return{m,e:el("label",{class:"vm-l"},el("span",{},n,o),r)}});
const mvD=el("button",{type:"button",class:"vm-b",onclick:()=>anda(desf,ref)},"Undo"),mvZ=el("button",{type:"button",class:"vm-b",onclick:()=>{const b=padrao();for(const l of Object.values(K))for(const k of l){const id=k+(celular.matches?"C":"");E[id]=b[id]}pinta();mostra();confirma()}},"Reset position");
const V=el("div",{class:"vm mv",id:"mv",role:"dialog","aria-label":"Size and position of the mask and the fan",hidden:""},el("div",{class:"vm-seg",role:"group","aria-label":"What to change"},...PB),el("div",{class:"mv-l"},...PL.map(x=>x.e)),
 el("div",{class:"mv-b"},el("small",{},"Drag on the screen to move."),mvD,mvZ,bPad("vm-b"),el("button",{type:"button",class:"vm-b vm-pri",onclick:()=>mover(false,true)},"Done")));
document.body.append(V);
UI["mv"]=()=>{PB.forEach(b=>b.setAttribute("aria-pressed",b.dataset.v===peca));PL.forEach(x=>x.m());html.dataset.peca=peca;const b=padrao();mvD.disabled=!desf.length;mvZ.disabled=Object.values(K).flat().every(k=>{const id=k+(celular.matches?"C":"");return E[id]===b[id]})};
function mover(a,foco){if(a===!V.hidden)return;
  if(a&&window.ARGOS.view()!=="home")document.querySelector("#nav .nb").click();
  V.hidden=camada.hidden=!a;html.classList.toggle("mv-on",a);if(a){mostra();scrollTo(0,0);PB.find(b=>b.dataset.v===peca).focus({preventScroll:true})}else{dedos.clear();if(foco)botao().focus()}}
/* one finger or the mouse moves; two fingers or the wheel resize */
const dedos=new Map();let ini0=null;
const marca0=()=>{const p=[...dedos.values()],[t,x,y]=ids();ini0=p.length?{t:E[t],x:E[x],y:E[y],cx:p.reduce((s,q)=>s+q[0],0)/p.length,cy:p.reduce((s,q)=>s+q[1],0)/p.length,d:p.length>1?Math.hypot(p[0][0]-p[1][0],p[0][1]-p[1][1]):0}:null};
camada.addEventListener("pointerdown",e=>{if(e.button)return;e.preventDefault();camada.setPointerCapture(e.pointerId);dedos.set(e.pointerId,[e.clientX,e.clientY]);marca0()});
camada.addEventListener("pointermove",e=>{if(!dedos.has(e.pointerId))return;dedos.set(e.pointerId,[e.clientX,e.clientY]);const p=[...dedos.values()],[t,x,y]=ids(),z=peca==="e"?1:E[K.e[0]+(celular.matches?"C":"")]/100;
  const cx=p.reduce((s,q)=>s+q[0],0)/p.length,cy=p.reduce((s,q)=>s+q[1],0)/p.length;E[x]=prende(x,ini0.x+(cx-ini0.cx)/argo.offsetWidth/z*100);E[y]=prende(y,ini0.y+(cy-ini0.cy)/argo.offsetHeight/z*100);
  if(ini0.d&&p.length>1)E[t]=prende(t,ini0.t*Math.hypot(p[0][0]-p[1][0],p[0][1]-p[1][1])/ini0.d);pinta();UI.mv()});
for(const k of["pointerup","pointercancel"])camada.addEventListener(k,e=>{if(!dedos.delete(e.pointerId))return;marca0();if(!dedos.size){confirma();mostra()}});
for(const k of["click","pointermove"])camada.addEventListener(k,e=>e.stopPropagation());
let tR=0;camada.addEventListener("wheel",e=>{e.preventDefault();const t=ids()[0];E[t]=prende(t,E[t]-Math.sign(e.deltaY)*3);pinta();UI.mv();clearTimeout(tR);tR=setTimeout(()=>{confirma();mostra()},350)},{passive:false});
const dizTela=()=>{pN.textContent=`You are ${celular.matches?"on a phone":"on a computer"}: the size and position of the mask and fan stay on this kind of device. Colors, type and lights apply to both.`};dizTela();
celular.addEventListener("change",()=>{UI.mv();barra();dizTela()});window.addEventListener("hashchange",()=>mover(false));document.getElementById("nav").addEventListener("click",()=>setTimeout(()=>{if(window.ARGOS.view()!=="home")mover(false)},0));
/* ---- start: what is on this device, then the database if it is newer ---- */
let localAt="",ini=null,localNovo=null;const leModo=v=>["dia","noite"].includes(v)?v:"auto",lerL=k=>{try{return JSON.parse(localStorage.getItem(CH+k)||"null")}catch(_){return null}};
const poeDef=v=>{if(!v||!v.estado||String(v.at)<=defAt)return false;defAt=String(v.at);DEF=leEst(v);return true};
poeDef(lerL("-padrao"));for(const d of LADOS){const l=lerL("-tam-"+d);if(l&&l.v&&l.at)tamS[d]={v:limpaTam(d,l.v),at:String(l.at)}}
{const l=lerL("");if(l&&l.estado){localAt=String(l.at||"");legado(l);ini=semTam(leEst(l));modo=leModo(l.modo);if(l.completo)localNovo=l}}
ini=comTam(ini||semTam(DEF));
try{lado=localStorage.getItem(CH+"-lado")||"esq";versoes=JSON.parse(localStorage.getItem(CH+"-versoes")||"[]")}catch(_){}
per=modo==="auto"?daHora():modo;html.dataset.periodo=per;{const e=arruma(ini);N={dia:e.dia,noite:e.noite};E={...PAD,...e.geral,...N[per]}}
firme=JSON.stringify(estado());salvo=comum();poeLado(lado);aplica();mostra();barra();hora();desenhaV();prepara();
window.addEventListener("load",()=>{aplica.k="";aplica()});
(async()=>{let d=null;try{d=window.claude&&await window.claude.use("db")}catch(_){}if(!d){dizer("No database access: the look stays on this device only.");return}
  d.collection("visuais").onSnapshot(q=>{const L=q.docs.map(x=>({...x.data(),id:x.id}));if(!bd){bd=d;for(const v of versoes)if(!L.some(y=>y.id===v.id))d.doc("visuais/"+v.id).set(v).catch(()=>{});try{localStorage.removeItem(CH+"-versoes")}catch(_){}}versoes=L.sort((a,b)=>String(b.at).localeCompare(String(a.at)));desenhaV()},()=>dizer("Could not read the saved looks."));
  /* the look follows the account: changed on the computer, changes on the phone */
  d.doc("visual/animacao").onSnapshot(s=>{bd=bd||d;const v=s.exists?s.data():null;if(anAt&&(!v||String(v.at)<anAt)){d.doc("visual/animacao").set({nivel:anV,at:anAt}).catch(()=>{});return}if(!v||String(v.at)<=anAt)return;anAt=String(v.at);try{localStorage.setItem(CA+"-em",anAt)}catch(_){}poeAn(v.nivel)},()=>{});
  const real=s=>!(s.metadata&&s.metadata.fromCache),renova=()=>{firme=JSON.stringify(estado());desf=[];ref=[];prepara();barra();hora()};
  d.doc("visual/padrao").onSnapshot(s=>{bd=bd||d;const v=s.exists?s.data():null,meuL=lerL("-padrao");
    if(poeDef(v)){loc("-padrao",v);const e=arruma(estado());if(!sujo)poeEstado(comTam(localAt?semTam(e):semTam(DEF)));else poeEstado(comTam(semTam(e)));if(!sujo){renova();if(!localAt)salvo=comum()}else barra()}
    else if(real(s)&&meuL&&(!v||String(v.at)<String(meuL.at)))d.doc("visual/padrao").set(meuL).catch(()=>{});
    if(real(s))defLido(true)},()=>defLido(false));
  for(const q of LADOS){let li=false;d.doc("visual/tamanho-"+q).onSnapshot(s=>{bd=bd||d;const v=s.exists?s.data():null;
    if(v&&v.v&&String(v.at)>tamS[q].at){tamS[q]={v:limpaTam(q,v.v),at:String(v.at)};loc("-tam-"+q,tamS[q]);poeEstado(comTam(semTam(estado())));if(sujo)firme=JSON.stringify(estado());else renova()}
    else if(real(s)&&!li&&tamS[q].at&&(!v||String(v.at)<tamS[q].at))d.doc("visual/tamanho-"+q).set(tamS[q]).catch(()=>{});
    if(real(s))li=true},()=>{})}
  d.doc("visual/atual").onSnapshot(s=>{bd=bd||d;const v=s.exists?s.data():null;
    if(v&&v.estado&&String(v.at)>localAt){localAt=String(v.at);legado(v);const[b0,m0]=JSON.parse(salvo),ag=cheio(JSON.parse(firme)),novo=cheio(semTam(leEst(v))),m=leModo(v.modo);salvo=JSON.stringify([novo,m]);
      /* what the person changed before the database answered stays on top of what came from it */
      const x=structuredClone(novo);if(sujo)for(const g in ag)for(const k in ag[g])if(ag[g][k]!==b0[g][k])x[g][k]=ag[g][k];
      if(!sujo||modo===m0)modo=m;per=modo==="auto"?daHora():modo;html.dataset.periodo=per;poeEstado(comTam(x));loc("",v);renova()}
    else if(real(s)&&!leu&&localNovo&&(!v||String(v.at)<localAt))d.doc("visual/atual").set(localNovo).catch(()=>{});
    if(real(s)&&!leu){leu=true;if(sujo){sujo=false;guarda()}}},()=>{});
})();
}
