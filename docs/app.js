'use strict';
const TIMES=[9,13,19],                       // when to schedule each video, phone's local time
  CHAT='https://claude.ai/code/session_018T5P2sNQqb6L3P7VKyYx3D';
const $=id=>document.getElementById(id),dirs=location.pathname.split('/'),
  hack=location.hostname==='raw.githack.com', // shows files straight from GitHub: /owner/repo/branch/docs/
  live=hack||location.hostname.endsWith('github.io'),
  owner=hack?dirs[1]:location.hostname.split('.')[0],repo=hack?dirs[2]:dirs[1]||`${owner}.github.io`,
  FILES=live?`https://raw.githubusercontent.com/${owner}/${repo}/videos/`:'videos/',NAME=live?`${owner}/${repo}`:'this repository';
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
let queue={videos:[],used:[],ideas:[]},state='loading',posted=store.get('posted',{}),rows=store.get('rows',null),sent=store.get('sent',null),skipped=new Set,copied=store.get('copied',{}),files={},busy=false,again=false,edit=false;

/* ---------- scheduling ---------- */
const at=h=>{const d=new Date;d.setHours(h,0,0,0);return d};
const clock=d=>d.toLocaleTimeString([],{hour:'numeric',minute:'2-digit'}).replace(':00 ',' ');
const plural=n=>n===1?'video':`${n} videos`;
// One batch of three at a time: the first one that isn't finished, otherwise the last one.
function batch(){
  const v=queue.videos,sets=[];for(let i=0;i<v.length;i+=3)sets.push(v.slice(i,i+3));
  return sets.find(b=>b.some(x=>!posted[x.id]||!copied[x.id]))||sets.at(-1)||[]}
const toSave=()=>batch().filter(v=>again||!posted[v.id]);
function drawVideos(){
  const list=batch(),save=toSave(),b=$('save');$('empty').hidden=!!list.length;
  $('empty').textContent={loading:'Loading your videos…',error:'Couldn’t load your videos. Check your connection, then reopen the app.',ready:'No videos waiting.'}[state];
  $('videos').replaceChildren(...list.map((v,i)=>{
    const li=document.createElement('li'),b=document.createElement('button'),img=document.createElement('img'),t=document.createElement('span'),c=document.createElement('span'),time=document.createElement('small');
    b.type='button';img.src=FILES+v.poster;img.alt='';t.className='title';t.textContent=v.title;time.textContent=clock(at(TIMES[i]));t.append(time);
    c.className='copy';c.textContent=copied[v.id]?'Copied ✓':'Copy caption';if(copied[v.id])li.className='done';
    b.onclick=()=>{copy(v.caption);copied[v.id]=1;store.set('copied',copied);toast('Caption copied');li.className='done';c.textContent='Copied ✓'};
    b.append(img,t,c);li.append(b);return li}));
  b.hidden=!save.length;$('again').hidden=!list.length||!!save.length;
  if(!busy)b.textContent=save.every(v=>files[v.id])?'Save to Photos':`Save ${plural(save.length)} (${save.reduce((n,v)=>n+v.mb,0)} MB)`;
  drawGo();
}
async function saveVideos(){
  if(busy)return;const list=toSave(),b=$('save');
  if(!list.every(v=>files[v.id])){
    busy=true;b.setAttribute('aria-busy','true');b.textContent='Loading…';
    const total=list.reduce((n,v)=>n+v.mb*1e6,0);let n=0;
    try{for(const v of list){
      if(files[v.id]){n+=files[v.id].size;continue}
      const r=await fetch(FILES+v.file);if(!r.ok)throw Error(r.status);const parts=[];
      for(const rd=r.body.getReader();;){const {done,value}=await rd.read();if(done)break;parts.push(value);n+=value.length;b.style.setProperty('--p',Math.min(100,n/total*100)+'%')}
      files[v.id]=new File(parts,`${v.id}.mp4`,{type:'video/mp4'})}}
    catch{toast('Couldn’t load everything. Tap to try again.')}
    busy=false;b.removeAttribute('aria-busy');b.style.removeProperty('--p');drawVideos();
    // iOS only opens the share sheet shortly after a tap. After a slow download it takes a second one.
    if(!list.every(v=>files[v.id])||!navigator.userActivation?.isActive)return;
  }
  const f=list.map(v=>files[v.id]),done=()=>{for(const v of list)posted[v.id]=Date.now();store.set('posted',posted);again=false;drawVideos()};
  if(!navigator.canShare?.({files:f})){for(const x of f){const a=document.createElement('a');a.href=URL.createObjectURL(x);a.download=x.name;a.click()}return done()}
  navigator.share({files:f}).then(done,e=>{if(!['AbortError','NotAllowedError'].includes(e.name))toast('Saving didn’t open. Tap again.')});
}
$('save').onclick=saveVideos;
$('again').onclick=()=>{again=true;drawVideos()};

/* ---------- creating ---------- */
const same=(a,b)=>a.trim().toLowerCase()===b.trim().toLowerCase();
function fresh(){
  const all=[...queue.ideas,...IDEAS],taken=[...queue.used,...store.get('asked',[]),...(rows||[]).map(r=>r[0])];
  const pool=p=>all.filter(i=>!taken.some(t=>same(t,i[0]))&&!(p&&skipped.has(i[0])));
  let c=pool(true);if(!c.length){skipped.clear();c=pool(false)}
  return c.length?[...c[Math.floor(Math.random()*c.length)]]:['','']}
function fill(){rows=[];for(let i=0;i<3;i++)rows.push(fresh());store.set('rows',rows)}
function drawIdeas(){
  drawPick();
  const locked=!!sent;$('ideas').classList.toggle('sent',locked);
  $('ideas').replaceChildren(...rows.map((r,i)=>{
    const li=document.createElement('li'),box=document.createElement('div'),inp=document.createElement('input'),p=document.createElement('p'),b=document.createElement('button');
    inp.value=r[0];inp.placeholder='Any place, or leave empty';inp.setAttribute('aria-label',`Video ${i+1} place`);inp.enterKeyHint='done';inp.autocomplete='off';inp.disabled=locked;
    p.textContent=r[1]||'Claude finds the story';
    inp.oninput=()=>{r[0]=inp.value;r[1]='';p.textContent='Claude finds the story';store.set('rows',rows);drawPick()};inp.onkeydown=e=>{if(e.key==='Enter')inp.blur()};
    b.type='button';b.disabled=locked;b.setAttribute('aria-label',`Different idea for video ${i+1}`);b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2.3 6.2M20 5v6h-6"/></svg>';
    b.onclick=()=>{if(r[0])skipped.add(r[0]);rows[i]=fresh();store.set('rows',rows);drawIdeas()};
    box.append(inp,p);li.append(box,b);return li}));
  drawGo();
}
function prompt(){
  const done=Object.keys(posted).filter(id=>queue.videos.some(v=>v.id===id));
  return `Make 3 new TikTok episodes. Follow PIPELINE.md in the GitHub repository ${NAME}.\n\n`
    +rows.map((r,i)=>`${i+1}. ${r[0].trim()||'Your pick: a real place with a creepy true story'}${r[1]?`: ${r[1]}`:''}`).join('\n')
    +`\n\nCheck the facts first. If a story doesn't hold up, replace it and tell me.\nWhen they pass your checks, publish them to the app.`
    +(done.length?`\nAlready saved to my phone, remove from the app: ${done.join(', ')}.`:'');
}
function drawPick(){
  $('pick').textContent=rows.map(r=>r[0].split(',')[0].trim()||'Claude’s pick').join(' · ');
  $('edit').hidden=!edit;$('change').hidden=!!sent;$('change').textContent=edit?'Done':'Change';$('change').setAttribute('aria-expanded',edit);
}
function drawGo(){
  const go=$('go');go.href=store.get('chat',CHAT);go.textContent=sent?'Copy again and open Claude':'Copy prompt and open Claude';go.classList.toggle('quiet',!!sent||!$('save').hidden);$('fresh').hidden=!sent;
}
$('go').onclick=e=>{
  const text=sent?sent.text:prompt(),ok=copy(text);
  if(!ok){e.preventDefault();$('manual').hidden=false;$('manual').value=text;$('manual').focus();$('manual').select();return toast('Copy this text, then tap again')}
  if(!sent){edit=false;sent={text,places:rows.map(r=>r[0]).filter(Boolean)};store.set('sent',sent);store.set('asked',[...new Set([...store.get('asked',[]),...sent.places])]);setTimeout(drawIdeas,400)}
  toast('Prompt copied. Paste it in the chat.');
};
function next(){sent=null;store.set('sent',null);$('manual').hidden=true;fill();drawIdeas()}
$('fresh').onclick=next;
$('change').onclick=()=>{edit=!edit;drawPick()};
$('link').onclick=()=>{const f=$('chat');f.hidden=!f.hidden;$('url').value=store.get('chat',CHAT);if(!f.hidden){$('url').focus();$('url').select()}};
$('chat').onsubmit=e=>{e.preventDefault();const u=$('url').value.trim();if(!/^https:\/\/claude\.ai\//.test(u))return toast('Use a link that starts with https://claude.ai/');store.set('chat',u);$('chat').hidden=true;drawGo();toast('Chat saved')};

/* ---------- shared ---------- */
function copy(text){ // synchronous first: survives leaving for another app in the same tap
  const t=document.createElement('textarea');t.value=text;t.readOnly=true;t.style.cssText='position:fixed;top:0;left:0;opacity:0;font-size:16px';document.body.append(t);t.select();t.setSelectionRange(0,text.length);
  let ok=false;try{ok=document.execCommand('copy')}catch{}t.remove();
  if(!ok&&navigator.clipboard){navigator.clipboard.writeText(text).catch(()=>{});ok=true}
  return ok}
let tt;function toast(m){$('toast').textContent=m;$('toast').classList.add('on');clearTimeout(tt);tt=setTimeout(()=>$('toast').classList.remove('on'),3200)}
async function load(){
  try{const r=await fetch(`${FILES}queue.json?t=${Date.now()}`,{cache:'no-store'});if(r.status===404)queue={videos:[],used:[],ideas:[]};else if(!r.ok)throw 0;else queue={videos:[],used:[],ideas:[],...await r.json()};state='ready'}
  catch{if(state!=='ready')state='error'}
  if(sent?.places.length&&sent.places.some(p=>queue.used.some(u=>same(u,p))))next();
  else if(!rows)fill();
  else if(!sent&&rows.some(r=>r[0]&&queue.used.some(u=>same(u,r[0])))){rows=rows.map(r=>r[0]&&queue.used.some(u=>same(u,r[0]))?fresh():r);store.set('rows',rows)}
  if(!$('ideas').contains(document.activeElement))drawIdeas();if(!busy)drawVideos();
}
drawVideos();load();
document.addEventListener('visibilitychange',()=>{if(!document.hidden)load()});
if(!navigator.standalone&&/iPhone/.test(navigator.userAgent))$('install').hidden=false;
