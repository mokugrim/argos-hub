/* Demo data for Argos. Everything here is made up.
   It stands in for the Claude database: it lives in memory and is gone when the page reloads. */
{
const D=(d,h=10,m=0)=>{const x=new Date();x.setDate(x.getDate()+d);x.setHours(h,m,0,0);return x};
const iso=(d,h,m)=>D(d,h,m).toISOString();
const day=d=>{const x=D(d);return`${x.getFullYear()}-${String(x.getMonth()+1).padStart(2,"0")}-${String(x.getDate()).padStart(2,"0")}`};
const I=[
["Temple at Sunset","ArtStation",["Inspiration","Worlds"],["light","columns"],"Backlight study. The sun behind the columns carries the whole composition.",0,1,1],
["Astrolabe of Crossed Rings","Behance",["Inspiration","References"],["gold","3D"],"Rings on different axes around a glowing core. A map that only opens at night.",1,0,1],
["Copper Amphora","Behance",["References","Inspiration"],["props","materials"],"Two colored lights and an almost empty background.",2,0,0],
["Falling Spheres","ArtStation",["Inspiration"],["composition","3D"],"Scale and material alone create the depth.",3,1,0],
["Dunes Under the Moon","ArtStation",["Inspiration","Worlds"],["landscape","night"],"A low silhouette, a huge sky and one point of light.",4,0,1],
["Stairway to the Portal","Behance",["Inspiration","Worlds"],["symmetry","portal"],"Symmetry leads the eye straight to the ring at the top.",5,1,0],
["Violet Crystal","ArtStation",["References","Inspiration"],["glass","materials"],"Warm light behind glass.",6,0,0],
["City of Obelisks","ArtStation",["Worlds","Inspiration"],["city","rhythm"],"Heights in a wave. The golden caps mark the way.",7,0,1],
["Helix Staircase","Behance",["References","Inspiration"],["rhythm","color"],"Violet and coral, with a golden step every five.",8,1,0],
["The Eye and the Three Rings","ArtStation",["Inspiration","References"],["eye","symbol"],"The seal on the last gate.",9,0,1],
["Lighting Dark Metal in 3D","YouTube",["Watch later"],["light","tutorial"],"Eighteen minutes on rim light and reflections over dark surfaces.",1,0,0],
["Gradients That Feel Real","YouTube",["Watch later","Tools"],["color","interface"],"Neighboring hues, a little noise and directional light.",3,0,0],
["Art Deco Frame Generator","GitHub",["Tools"],["svg","ornament"],"Corners and dividers from a handful of parameters.",6,0,1],
["Glass Panel Library","GitHub",["Tools"],["css","interface"],"Blur, gradient borders and contrast that holds.",8,0,0],
["Greek Myths in 12 Maps","Web",["Ideas"],["mythology","reading"],"Where every story happens and how they cross.",7,0,0],
["Roman Type for Screens","Web",["References"],["typography"],"Why inscription letters work so well at large sizes.",0,0,0]];
const T1=["Study of","Reference:","Palette of","World with","Material:","Detail of","Lighting","Texture of"],T2=["ancient bronze","polished marble","dark glass","mechanical wings","masks","constellations","golden cloth","ruins","mist","shields","jewels","gates"],S=["ArtStation","Behance","YouTube","GitHub","Web"],C=["References","Inspiration","Worlds","Ideas","Tools","Watch later"],G=["light","3D","materials","color","ornament","character","interface","worlds"];
const items=I.map(([title,source,categories,tags,summary,c,un,fav],k)=>({id:"d"+k,box:"library",title,url:"https://example.com/"+k,source,categories,tags,summary,note:"",links:[],flags:[],status:un?"later":"seen",seen:!un,fav:!!fav,origin:"manual",image:c==null?"":`img/c${c}.webp`,createdAt:iso(-1-Math.floor(k/2),18-k%9,(k*17)%60)}));
for(let k=0;k<86;k++)items.push({id:"e"+k,box:"library",title:T1[k%8]+" "+T2[(k*5)%12],url:"https://example.com/e"+k,source:S[k%5],categories:[C[(k*7)%6]],tags:[G[k%8],G[(k*3+1)%8]].filter((x,i,a)=>a.indexOf(x)===i),summary:"Saved for the next game.",note:"",links:[],flags:[],status:k%5<2?"later":"seen",seen:k%5>=2,fav:k%13===0,origin:"manual",image:`img/c${(k*3+k%7)%10}.webp`,createdAt:iso(-9-k,9+k%11,(k*7)%60)});
[["A short film on shadow theater","YouTube",8,0],["Helmets from the old museum","Instagram",2,0],["A thread on star maps","X",4,-1]].forEach(([title,source,c,d],k)=>items.push({id:"i"+k,box:"inbox",title,url:"https://example.com/i"+k,source,categories:[],tags:[],summary:"No category yet.",note:"",links:[],flags:[],status:"later",seen:false,fav:false,origin:"extension",image:c==null?"":`img/c${c}.webp`,createdAt:iso(d,9+k,12*k)}));
const td=(id,text,due,x={})=>({id,text,done:false,due:due==null?"":day(due),notes:"",subtasks:[],itemIds:[],noteIds:[],createdAt:iso(-3),origin:"manual",...x});
const todos=[
td("t1","Send the trailer draft",0,{itemIds:["d7"]}),
td("t2","Choose the main theme",0,{noteIds:["n3"],createdAt:iso(-2)}),
td("t3","Book the voice session",0,{createdAt:iso(-1,9)}),
td("t4","Lock the opening scene",0,{itemIds:["d5"],noteIds:["n1"],createdAt:iso(-1,11)}),
td("t5","Study light on dark metal",2,{itemIds:["d10"]}),
td("t6","Playtest with the art team",3),
td("t7","Write the riddle of the gate",5,{noteIds:["n2","n1"]}),
td("t8","Collect sounds of stone",null),
td("t9","Name the hall of obelisks",null,{itemIds:["d7"]}),
td("t10","Sketch the key",-2,{done:true,doneAt:iso(-1)}),
td("t11","List every eye in the hall",-3,{done:true,doneAt:iso(-2)})];
const nt=(id,title,category,tags,h,md)=>({id,title,category,tags,md,itemIds:[...md.matchAll(/\[\[card:([^\]|]+)/g)].map(m=>m[1]),createdAt:iso(-6),updatedAt:iso(-h,16-h,20)});
const notes=[
nt("n1","The Last Gate","Game",["story","world"],0,"A hundred eyes guard the last gate. Only one of them can see you.\n\n[[card:d0|large]] [[card:d5|large]]\n\n## The first room\n\n- The door is awake before you are\n- Gold remembers every hand that touched it\n\n## Next\n\n[[task:t4]] [[task:t7]]"),
nt("n2","Rules of the Hundred Eyes","Game",["mythology"],1,"An open eye is something you have not faced yet.\n\n> One hundred on the wall. One on you.\n\n[[task:t7]]"),
nt("n3","Sounds of the Temple","Music",["sound"],2,"- Bronze, struck once\n- Wind through the obelisks\n\n[[task:t2]]"),
nt("n4","Materials to Study","Art",["3D"],3,"1. Bronze with patina\n2. Dark glass\n3. Marble\n\n[[card:d2]] [[card:d6]]")];
const nightId=n=>{const x=new Date();x.setDate(x.getDate()-n-(x.getHours()<12?1:0));return`${x.getFullYear()}-${String(x.getMonth()+1).padStart(2,"0")}-${String(x.getDate()).padStart(2,"0")}`};
const night=[[1,"A door that only opens for whoever brought three questions."],[3,"Old metal does not shine. It gives the light back slowly."],[6,"A name for a place: the Hall of Obelisks."]].map(([n,text])=>({id:nightId(n),text,createdAt:iso(-n-1,23),updatedAt:iso(-n-1,23,40)}));
const store={items,todos,notes,night,visuais:[],visual:[]};
const meta={prefs:{name:"Iris",favCats:["Inspiration"],hiddenCats:[],menuHidden:[]}};
const listeners={};const soon=f=>setTimeout(f,0);
const snap=n=>({docs:(store[n]??=[]).map(x=>({id:x.id,data:()=>structuredClone(x)}))});
const emit=n=>(listeners[n]||[]).forEach(f=>f(snap(n)));
const db={
 collection:n=>({onSnapshot:f=>{(listeners[n]??=[]).push(f);soon(()=>f(snap(n)))}}),
 doc:p=>{const[n,id]=p.split("/");return{
  set:async v=>{if(n==="meta"){meta[id]=structuredClone(v);return}const L=store[n]??=[],k=L.findIndex(x=>x.id===id),x={...structuredClone(v),id};k<0?L.push(x):L[k]=x;soon(()=>emit(n))},
  delete:async()=>{store[n]=(store[n]||[]).filter(x=>x.id!==id);soon(()=>emit(n))},
  onSnapshot:f=>soon(()=>{const x=n==="meta"?meta[id]:(store[n]||[]).find(y=>y.id===id);f({exists:!!x,data:()=>structuredClone(x)})})}}};
/* calendars: [name, access, [day, hour, minute, length, title, has a video call]] */
const cals=[
["Personal","owner",[[0,18,30,60,"Training"],[1,20,0,90,"Movie night"],[3,12,30,60,"Lunch"]]],
["Studio","owner",[[0,9,30,45,"Story review",1],[0,14,0,60,"Art sync",1],[1,11,0,60,"Art review",1],[2,10,0,30,"Quick sync",1],[4,15,0,90,"Demo day",1]]],
["Client","freeBusyReader",[[0,16,0,60,""],[1,14,0,60,""],[2,16,0,60,""]]]];
const mcp={callTool:async(server,tool,a)=>{
 if(tool==="list_calendars")return{payload:{calendars:cals.map(([summary],i)=>({id:"calendar-"+i,summary}))}};
 const[,accessRole,events]=cals[+a.calendarId.split("-")[1]];
 return{payload:{accessRole,events:events.map(([d,h,m,min,summary,call],i)=>({id:"e"+i,summary,start:{dateTime:iso(d,h,m)},end:{dateTime:new Date(D(d,h,m).getTime()+min*6e4).toISOString()},conferenceUrl:call?"https://example.com/call":""}))}}}};
window.claude={use:async n=>({db,mcp})[n]||null};
}
