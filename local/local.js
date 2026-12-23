/* Stands in for the Claude platform when Argos runs on your own computer.
   It offers the few calls the app uses and keeps everything in the data folder. */
{
const EVERY=2000; // how often to look for changes made outside this page, in ms
const watched=new Map(); // collection -> {docs,tag,listeners}

const send=async(path,options={})=>{
  const answer=await fetch(path,{...options,headers:{"X-Argos":"1",...options.headers}});
  if(!answer.ok&&answer.status!==304)throw new Error((await answer.json().catch(()=>({}))).error||"error "+answer.status);
  return answer};

const doc=d=>({id:d.id,exists:true,data:()=>structuredClone(d.data)});
const read=async name=>{
  const w=watched.get(name);
  if(w.busy)return w.busy;
  return w.busy=(async()=>{try{
    const answer=await send("/_db/"+name,{cache:"no-store",headers:w.tag?{"If-None-Match":w.tag}:{}});
    if(answer.status===304)return;
    w.docs=await answer.json();w.tag=answer.headers.get("ETag");
    for(const l of w.listeners)l.data(w.docs)
  }catch(e){if(!w.docs)for(const l of w.listeners)l.error?.(e)}finally{w.busy=null}})()};
const watch=(name,data,error)=>{
  if(!watched.has(name))watched.set(name,{docs:null,tag:"",listeners:new Set(),busy:null});
  const w=watched.get(name),l={data,error};w.listeners.add(l);
  if(w.docs)queueMicrotask(()=>data(w.docs));else read(name);
  return()=>w.listeners.delete(l)};

/* one write at a time per record, in the order they were made */
const queues=new Map();
const write=(path,options)=>{
  const job=(queues.get(path)||Promise.resolve()).catch(()=>{}).then(()=>send("/_db/"+path,options));
  queues.set(path,job);
  return job.then(async()=>{const name=path.split("/")[0];if(watched.has(name)){await watched.get(name).busy;await read(name)}})};

const db={
  collection:name=>({onSnapshot:(data,error)=>watch(name,docs=>data({docs:docs.map(doc)}),error)}),
  doc:path=>{const[name,id]=path.split("/"),url=name+"/"+encodeURIComponent(id);return{
    set:value=>write(url,{method:"PUT",body:JSON.stringify(value)}),
    delete:()=>write(url,{method:"DELETE"}),
    onSnapshot:(data,error)=>{let last;return watch(name,docs=>{
      const d=docs.find(x=>x.id===id),now=JSON.stringify(d);if(now===last&&last!==undefined)return;last=now??"";
      data(d?doc(d):{id,exists:false,data:()=>undefined})},error)}}}};

const assets={upload:async file=>(await send("/_blob",{method:"POST",headers:{"Content-Type":file.type},body:file})).json()};
const downloads={save:async({filename,data})=>{
  const a=document.createElement("a");a.href=URL.createObjectURL(data);a.download=filename;a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),60000)}};

setInterval(()=>{if(!document.hidden)for(const name of watched.keys())read(name)},EVERY);
window.claude={use:async name=>({db,assets,downloads})[name]||null};
}
