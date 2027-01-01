'use strict';
const TIMES=[9,13,19],                       // when to schedule each video, phone's local time
  CHAT='https://claude.ai/code/session_018T5P2sNQqb6L3P7VKyYx3D';
const $=id=>document.getElementById(id),dirs=location.pathname.split('/'),
  hack=location.hostname==='raw.githack.com', // shows files straight from GitHub: /owner/repo/branch/docs/
  live=hack||location.hostname.endsWith('github.io'),
  owner=hack?dirs[1]:location.hostname.split('.')[0],repo=hack?dirs[2]:dirs[1]||`${owner}.github.io`,
  FILES=live?`https://raw.githubusercontent.com/${owner}/${repo}/videos/`:'videos/',NAME=live?`${owner}/${repo}`:'this repository';
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
let queue={videos:[],used:[],ideas:[]},state='loading',posted=store.get('posted',{}),rows=store.get('rows',null),sent=store.get('sent',null),copied=store.get('copied',{}),off=new Set(store.get('off',[])),own=store.get('own',''),skipped=new Set,files={},bytes={},retried='',busy=false,shown='';

/* ---------- the video ---------- */
const done=v=>posted[v.id]&&copied[v.id],current=()=>queue.videos.find(v=>!done(v));
const clock=h=>{const d=new Date;d.setHours(h,0,0,0);return d.toLocaleTimeString([],{hour:'numeric',minute:'2-digit'}).replace(':00 ',' ')};
const slot=()=>TIMES[Object.keys(posted).filter(id=>copied[id]).length%3]; // the three times take turns
const lastStep=()=>{const v=current();if(v&&posted[v.id])return [posted,'posted',v.id];const p=queue.videos.filter(done).at(-1);return p&&[copied,'copied',p.id]};
function drawVideo(){
  const v=current(),b=$('step'),left=queue.videos.filter(x=>!done(x)).length;$('video').hidden=!v;$('empty').hidden=!!v;$('back').hidden=!lastStep()||busy;
  if(!v){shown='';$('screen').removeAttribute('src');
    $('empty').textContent={loading:'Loading…',error:'Couldn’t load your videos. Check your connection, then reopen the app.',ready:queue.videos.length?'All done. Make new videos below.':'No videos waiting. Make new ones below.'}[state];return}
  const s=$('screen'),f=files[v.id],key=v.id+!!f;
  if(shown!==key){shown=key;s.poster=FILES+v.poster;s.setAttribute('aria-label',v.title);s.controls=!!f;if(s.src)URL.revokeObjectURL(s.src);if(f)s.src=URL.createObjectURL(f);else{s.removeAttribute('src');s.load()}}
  $('about').textContent=`${v.title}, ${clock(slot())}`;$('left').textContent=left>1?`${left-1} more`:'';
  if(!busy)b.textContent=posted[v.id]?'Copy caption':f?'Save to Photos':'Save video';
}
$('screen').onerror=()=>{ // can't play: try once with a rebuilt file, otherwise show the still picture. Saving works either way
  const s=$('screen'),v=current();if(!s.getAttribute('src'))return;
  if(v&&bytes[v.id]&&retried!==v.id){retried=v.id;build(v.id);shown='';return drawVideo()}
  URL.revokeObjectURL(s.src);s.removeAttribute('src');s.controls=false;s.load()};
async function fetchVideo(v,show){
  const r=await fetch(FILES+v.file);if(!r.ok)throw Error(r.status);
  const total=+r.headers.get('content-length')||v.mb*1e6,parts=[];let n=0;
  for(const rd=r.body.getReader();;){const {done:end,value}=await rd.read();if(end)break;parts.push(value);n+=value.length;if(show)$('step').style.setProperty('--p',Math.min(100,n/total*100)+'%')}
  bytes[v.id]=parts;build(v.id)}
// iOS can drop a file's contents while another app is open, so the raw bytes stay here and the file is rebuilt from them
const build=id=>files[id]=new File(bytes[id],`${id}.mp4`,{type:'video/mp4'});
const loads={};
const loadVideo=v=>loads[v.id]??=fetchVideo(v,true).finally(()=>delete loads[v.id]);
async function saveVideo(v){
  const b=$('step');
  if(!files[v.id]){
    busy=true;b.setAttribute('aria-busy','true');b.textContent='Loading…';drawVideo();
    try{await loadVideo(v)}catch{toast('Couldn’t load the video. Tap to try again.')}
    busy=false;b.removeAttribute('aria-busy');b.style.removeProperty('--p');drawVideo();
    // iOS only opens the share sheet shortly after a tap. After a slow download it takes a second one.
    if(!files[v.id]||!navigator.userActivation?.isActive)return;
  }
  const f=files[v.id],ok=()=>{posted[v.id]=Date.now();store.set('posted',posted);drawVideo()};
  if(!navigator.canShare?.({files:[f]})){const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();return ok()}
  navigator.share({files:[f]}).then(ok,e=>{if(!['AbortError','NotAllowedError'].includes(e.name))toast('Saving didn’t open. Tap again.')});
}
$('step').onclick=()=>{
  const v=current();if(!v||busy)return;if(!posted[v.id])return saveVideo(v);
  copy(v.caption);copied[v.id]=1;store.set('copied',copied);delete files[v.id];delete bytes[v.id];toast('Caption copied');drawVideo();
  const n=current();if(n&&!files[n.id])loadVideo(n).then(drawVideo,()=>{}); // you're saving videos, so have the next one ready
};
$('back').onclick=()=>{const [map,name,id]=lastStep();delete map[id];store.set(name,map);drawVideo()};

/* ---------- topics ---------- */
const same=(a,b)=>a.trim().toLowerCase()===b.trim().toLowerCase();
function fresh(){
  const all=[...queue.ideas,...IDEAS],taken=[...queue.used,...store.get('asked',[]),...(rows||[]).map(r=>r[0])];
  const pool=p=>all.filter(i=>!taken.some(t=>same(t,i[0]))&&!(p&&skipped.has(i[0])));
  let c=pool(true);if(!c.length){skipped.clear();c=pool(false)}
  return c.length?[...c[Math.floor(Math.random()*c.length)]]:['Claude’s pick','A real place with a creepy true story']}
function fill(){rows=[];for(let i=0;i<3;i++)rows.push(fresh());off.clear();own='';keep()}
function keep(){store.set('rows',rows);store.set('off',[...off]);store.set('own',own)}
const chosen=()=>[...rows.filter((r,i)=>!off.has(i)),...(own.trim()?[[own.trim(),'']]:[])];
function drawTopics(){
  const locked=!!sent;$('topics').classList.toggle('sent',locked);
  $('topics').replaceChildren(...rows.map((r,i)=>{
    const li=document.createElement('li'),pick=document.createElement('button'),b=document.createElement('button'),t=document.createElement('b'),p=document.createElement('small');
    pick.type=b.type='button';pick.className='topic';pick.disabled=b.disabled=locked;pick.setAttribute('aria-pressed',!off.has(i));t.textContent=r[0];p.textContent=r[1];pick.append(t,p);
    pick.onclick=()=>{off.has(i)?off.delete(i):off.add(i);keep();pick.setAttribute('aria-pressed',!off.has(i));drawGo()};
    b.className='swap';b.setAttribute('aria-label',`Different topic instead of ${r[0]}`);b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2.3 6.2M20 5v6h-6"/></svg>';
    b.onclick=()=>{skipped.add(r[0]);rows[i]=fresh();off.delete(i);keep();drawTopics()};
    li.append(pick,b);return li}));
  if(document.activeElement!==$('own'))$('own').value=own;$('own').disabled=locked;$('own').hidden=locked&&!own;drawGo();
}
$('own').oninput=()=>{own=$('own').value;keep();drawGo()};
$('own').onkeydown=e=>{if(e.key==='Enter')$('own').blur()};
function prompt(){
  const list=chosen(),saved=Object.keys(posted).filter(id=>queue.videos.some(v=>v.id===id));
  return `Make ${list.length===1?'1 new episode':`${list.length} new episodes`}. Follow PIPELINE.md in ${NAME}.\n\n`
    +list.map((r,i)=>`${i+1}. ${r[0]}${r[1]?`: ${r[1]}`:''}`).join('\n')
    +(saved.length?`\n\nAlready saved, remove from the app: ${saved.join(', ')}`:'');
}
function drawGo(){
  const go=$('go'),n=chosen().length;go.href=store.get('chat',CHAT);go.classList.toggle('quiet',!!sent);go.classList.toggle('off',!sent&&!n);go.setAttribute('aria-disabled',!sent&&!n);
  go.textContent=sent?'Copy again and open Claude':n?`Make ${n===1?'1 video':`${n} videos`} in Claude`:'Choose a topic';$('fresh').hidden=!sent;
}
$('go').onclick=e=>{
  if(!sent&&!chosen().length)return e.preventDefault();
  const text=sent?sent.text:prompt(),ok=copy(text);
  if(!ok){e.preventDefault();$('manual').hidden=false;$('manual').value=text;$('manual').focus();$('manual').select();return toast('Copy this text, then tap again')}
  if(!sent){sent={text,places:chosen().map(r=>r[0])};store.set('sent',sent);store.set('asked',[...new Set([...store.get('asked',[]),...sent.places])]);setTimeout(drawTopics,400)}
  toast('Prompt copied. Paste it in the chat.');
};
function next(){sent=null;store.set('sent',null);$('manual').hidden=true;fill();drawTopics()}
$('fresh').onclick=next;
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
  const used=p=>queue.used.some(u=>same(u,p));
  if(sent?.places.some(used))next();else if(!rows)fill();
  else if(!sent&&rows.some(r=>!r[0]||used(r[0]))){rows=rows.map(r=>!r[0]||used(r[0])?fresh():r);keep()}
  drawTopics();drawVideo();
}
drawVideo();load();
document.addEventListener('visibilitychange',()=>{if(document.hidden)return;if($('screen').paused){for(const id in bytes)build(id);retried='';shown=''}load()});
if(!navigator.standalone&&/iPhone/.test(navigator.userAgent))$('install').hidden=false;
