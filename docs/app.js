'use strict';
const TIMES=[9,13,19],                       // post times, phone's local time
  OPENS=[7,11,17],                           // from this hour on, a post counts for that time
  CHAT='https://claude.ai/code/session_018T5P2sNQqb6L3P7VKyYx3D';
const $=id=>document.getElementById(id),dirs=location.pathname.split('/'),
  hack=location.hostname==='raw.githack.com', // shows files straight from GitHub: /owner/repo/branch/docs/
  live=hack||location.hostname.endsWith('github.io'),
  owner=hack?dirs[1]:location.hostname.split('.')[0],repo=hack?dirs[2]:dirs[1]||`${owner}.github.io`,
  FILES=live?`https://raw.githubusercontent.com/${owner}/${repo}/videos/`:'videos/',NAME=live?`${owner}/${repo}`:'this repository';
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
let queue={videos:[],used:[],ideas:[]},state='loading',posted=store.get('posted',{}),rows=store.get('rows',null),sent=store.get('sent',null),skipped=new Set,file=null,busy=false,last=null;

/* ---------- posting ---------- */
const at=(h,add=0)=>{const d=new Date;d.setDate(d.getDate()+add);d.setHours(h,0,0,0);return d};
const clock=d=>d.toLocaleTimeString([],{hour:'numeric',minute:'2-digit'}).replace(':00 ',' ');
const slotDone=i=>Object.values(posted).some(t=>t>=at(OPENS[i])&&t<(OPENS[i+1]?at(OPENS[i+1]):at(24)));
const waiting=()=>queue.videos.filter(v=>!posted[v.id]);
function drawTimes(){
  const now=new Date;let i=TIMES.length-1;while(i>0&&now<at(OPENS[i]))i--;
  let target=at(TIMES[i]);if(slotDone(i)){i++;target=i<3?at(TIMES[i]):at(TIMES[0],1)}
  const min=Math.ceil((target-now)/6e4),h=Math.floor(min/60),m=min%60;
  $('when').textContent=min<=0?'Time to post':'Next post in '+(h?`${h}h${m?` ${m}m`:''}`:`${m}m`);
  $('slots').replaceChildren(...TIMES.map((t,k)=>{const li=document.createElement('li'),s=document.createElement('small'),d=slotDone(k);li.textContent=clock(at(t));
    s.textContent=d?'Posted':k===i?(min<=0?'Now':'Next'):k<i?'Missed':'Later';if(k===i){li.className='now';li.setAttribute('aria-current','time')}li.append(s);return li}));
}
function drawCard(){
  const list=waiting(),v=list[0];$('card').hidden=!v;$('empty').hidden=!!v;
  if(!v){$('empty').textContent={loading:'Loading your videos…',error:'Couldn’t load your videos. Check your connection, then reopen the app.',ready:'No videos waiting. Create three below.'}[state];return}
  if($('card').dataset.id!==v.id){file=null;$('card').dataset.id=v.id;$('poster').src=FILES+v.poster;$('title').textContent=v.title;$('post').style.removeProperty('--p')}
  $('left').textContent=list.length>1?`${list.length-1} more waiting`:'Last one waiting';
  if(!busy)$('post').textContent=file?'Post to TikTok':`Get video (${v.mb} MB)`;
}
async function getVideo(v){
  const b=$('post');busy=true;b.setAttribute('aria-busy','true');b.textContent='Loading…';
  try{
    const r=await fetch(FILES+v.file);if(!r.ok)throw Error(r.status);
    const total=+r.headers.get('content-length')||v.mb*1e6,parts=[];let n=0;
    for(const rd=r.body.getReader();;){const {done,value}=await rd.read();if(done)break;parts.push(value);n+=value.length;b.style.setProperty('--p',Math.min(100,n/total*100)+'%')}
    if(waiting()[0]===v)file=new File(parts,`${v.id}.mp4`,{type:'video/mp4'});
  }catch{toast('Couldn’t load the video. Tap to try again.')}
  busy=false;b.removeAttribute('aria-busy');drawCard();
}
// The file is already in memory here, so the share sheet opens inside the tap (iOS rejects it otherwise).
function shareVideo(v){
  copy(v.caption);
  if(!navigator.canShare?.({files:[file]})){const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download=file.name;a.click();return markPosted(v,'Saved. Caption copied.')}
  toast('Caption copied. Paste it in TikTok.');
  navigator.share({files:[file]}).then(()=>markPosted(v),e=>{if(e.name!=='AbortError')toast('Sharing didn’t open. Tap again.')});
}
function markPosted(v,msg){posted[v.id]=Date.now();store.set('posted',posted);last=v;$('undo').hidden=false;$('undo').firstElementChild.textContent=`${v.title.split(',')[0]} marked as posted.`;if(msg)toast(msg);drawTimes();drawCard()}
$('undo').lastElementChild.onclick=()=>{delete posted[last.id];store.set('posted',posted);$('undo').hidden=true;drawTimes();drawCard()};
$('post').onclick=()=>{const v=waiting()[0];if(!v||busy)return;file?shareVideo(v):getVideo(v)};
if(live)$('remind').href=`webcal://${location.host}${location.pathname.replace(/[^/]*$/,'')}remind.ics`;

/* ---------- creating ---------- */
const same=(a,b)=>a.trim().toLowerCase()===b.trim().toLowerCase();
function fresh(){
  const all=[...queue.ideas,...IDEAS],taken=[...queue.used,...store.get('asked',[]),...(rows||[]).map(r=>r[0])];
  const pool=p=>all.filter(i=>!taken.some(t=>same(t,i[0]))&&!(p&&skipped.has(i[0])));
  let c=pool(true);if(!c.length){skipped.clear();c=pool(false)}
  return c.length?[...c[Math.floor(Math.random()*c.length)]]:['','']}
function fill(){rows=[];for(let i=0;i<3;i++)rows.push(fresh());store.set('rows',rows)}
function drawIdeas(){
  const locked=!!sent;$('ideas').classList.toggle('sent',locked);
  $('ideas').replaceChildren(...rows.map((r,i)=>{
    const li=document.createElement('li'),box=document.createElement('div'),inp=document.createElement('input'),p=document.createElement('p'),b=document.createElement('button');
    inp.value=r[0];inp.placeholder='Any place, or leave empty';inp.setAttribute('aria-label',`Video ${i+1} place`);inp.enterKeyHint='done';inp.autocomplete='off';inp.disabled=locked;
    p.textContent=r[1]||'Claude finds the story';
    inp.oninput=()=>{r[0]=inp.value;r[1]='';p.textContent='Claude finds the story';store.set('rows',rows);drawGo()};inp.onkeydown=e=>{if(e.key==='Enter')inp.blur()};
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
    +(done.length?`\nAlready posted, remove from the app: ${done.join(', ')}.`:'');
}
function drawGo(){
  const go=$('go');go.href=store.get('chat',CHAT);go.textContent=sent?'Copy again and open Claude':'Copy prompt and open Claude';go.classList.toggle('quiet',!!sent);$('fresh').hidden=!sent;
}
$('go').onclick=e=>{
  const text=sent?sent.text:prompt(),ok=copy(text);
  if(!ok){e.preventDefault();$('manual').hidden=false;$('manual').value=text;$('manual').focus();$('manual').select();return toast('Copy this text, then tap again')}
  if(!sent){sent={text,places:rows.map(r=>r[0]).filter(Boolean)};store.set('sent',sent);store.set('asked',[...new Set([...store.get('asked',[]),...sent.places])]);setTimeout(drawIdeas,400)}
  toast('Prompt copied. Paste it in the chat.');
};
function next(){sent=null;store.set('sent',null);$('manual').hidden=true;fill();drawIdeas()}
$('fresh').onclick=next;
$('change').onclick=()=>{const f=$('chat');f.hidden=!f.hidden;$('url').value=store.get('chat',CHAT);if(!f.hidden){$('url').focus();$('url').select()}};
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
  if(!$('ideas').contains(document.activeElement))drawIdeas();drawTimes();drawCard();
}
drawTimes();drawCard();load();setInterval(drawTimes,15e3);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)load()});
if(!navigator.standalone&&/iPhone/.test(navigator.userAgent))$('install').hidden=false;
