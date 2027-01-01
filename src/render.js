// node render.js <video> <outfile|--sheet dir> [part parts]
const {spawn}=require('child_process');const fs=require('fs');const {createCanvas}=require('@napi-rs/canvas');
const K=require('./kit'),L=require('./lib');const {W,H}=K,FPS=30;
const V=process.argv[2];const v=require('./'+V);const wf=__dirname+`/../out/${V}.words.json`;
function timeline(){ // chunk start times: from alignment if available, else estimated
  const ch=v.shots.map(s=>({text:s[0],fn:s[1],o:s[2]||s[1].o||{}}));let T=[],intro={tC:4.3,tCity:5.0,tGray:5.9},t0=6.7,end;
  if(fs.existsSync(wf)){const j=JSON.parse(fs.readFileSync(wf));intro=j.intro;T=j.chunks;end=j.end}
  else{let t=t0;for(const c of ch){T.push(t);t+=.22+c.text.replace(/[^a-z0-9]/gi,'').length*.064+(/[.?!]$/.test(c.text)?.28:/,$/.test(c.text)?.12:0)}end=t+.8}
  const sc=[];ch.forEach((c,i)=>{c.t=T[i];if(c.fn)sc.push({fn:c.fn,o:c.o,t:T[i],i});});sc.forEach((s,i)=>s.d=(i+1<sc.length?sc[i+1].t:end)-s.t);return {ch,sc,intro:{...v.meta,...intro},end}}
const TL=timeline();
function drawScene(g,s,T){const lt=Math.max(0,T-s.t),B=Math.floor(T*10),qt=Math.floor(lt*10)/10,u=Math.min(1,qt/s.d),cu=Math.min(1,lt/s.d);
  const z0=s.o.z0??1.0,z1=s.o.z1??1.055,pop=.035*Math.exp(-lt*14),z=(z0+(z1-z0)*cu)*(1+pop),cx=s.o.cx??540,cy=s.o.cy??860,sh=s.o.shake?s.o.shake*Math.exp(-lt*2.2):0;
  g.save();g.translate(cx+K.noise(T*14,5)*sh,cy+K.noise(T*14,8)*sh);g.scale(z*(1+sh/900),z*(1+sh/900));g.translate(-cx,-cy);K.begin(g,B,s.i+1);try{s.fn(qt,s.d,u)}catch(e){console.error('scene',s.i,TL.ch[s.i].text,e.message);throw e}g.restore();L.post(g,B)}
const HK=(TL.intro.hook||[]).map((t,k,a)=>({t,d:(a[k+1]??TL.intro.g0)-t,i:900+k,text:v.hook[k][0],fn:v.hook[k][1],o:v.hook[k][2]||v.hook[k][1].o||{}})),G0=TL.intro.g0||0,GM={...TL.intro,tC:TL.intro.tC-G0,tCity:TL.intro.tCity-G0,tGray:TL.intro.tGray-G0,...(G0&&{turns:520})};
function frame(g,T){g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.fillStyle='#000';g.fillRect(0,0,W,H);const first=TL.sc[0].t;
  if(T<G0){let s=HK[0];for(const q of HK)if(q.t<=T+1e-6)s=q;if(T<.1&&v.meta.cover){s=HK[v.meta.ci||0];drawScene(g,{...s,o:{...s.o,shake:0}},s.t+.5);return L.cover(g,v.meta)}drawScene(g,s,T);return L.caption(g,s.text,T-s.t)} // the first 3 frames are the cover picture
  K.begin(g,0,0);if(T<first-.28)return L.globe(g,T-G0,GM);
  let s=TL.sc[0];for(const q of TL.sc)if(q.t<=T+1e-6)s=q;drawScene(g,s,T);
  if(T<first){g.save();if(!frame.gc)frame.gc=createCanvas(W,H);const c=frame.gc.getContext('2d');K.begin(c,0,0);L.globe(c,T-G0,GM);g.globalAlpha=(first-T)/.28;g.drawImage(frame.gc,0,0);g.restore();return}
  let c=null;for(const q of TL.ch)if(q.t<=T+1e-6)c=q;if(c&&T<TL.end-.1)L.caption(g,c.text,T-c.t)}
module.exports={TL,frame};
if(require.main===module)(async()=>{const c=createCanvas(W,H),g=c.getContext('2d');
  if(process.argv[3]==='--sheet'){const dir=process.argv[4],[a,b]=[+(process.argv[5]||0),+(process.argv[6]||999)],cols=9,sc=TL.sc.slice(a,b),tw=250,th=444,S=createCanvas(cols*tw,Math.ceil(sc.length/cols)*th),x=S.getContext('2d');sc.forEach((s,i)=>{frame(g,s.t+s.d*(s.o.at??.6));x.drawImage(c,(i%cols)*tw,Math.floor(i/cols)*th,tw-4,th-4);x.fillStyle='#ff0';x.font='20px sans-serif';x.fillText(a+i,(i%cols)*tw+6,Math.floor(i/cols)*th+22)});fs.writeFileSync(`${dir}/${V}_${a}.jpg`,S.toBuffer('image/jpeg',88));console.log(V,'scenes',TL.sc.length,'dur',TL.end.toFixed(1));return}
  if(process.argv[3]==='--at'){for(const t of process.argv.slice(5)){frame(g,+t);fs.writeFileSync(`${process.argv[4]}/${V}_${t}.jpg`,c.toBuffer('image/jpeg',92))}return}
  const part=+(process.argv[4]||0),parts=+(process.argv[5]||1),N=Math.round(TL.end*FPS),a=Math.floor(N*part/parts),b=Math.floor(N*(part+1)/parts);
  const ff=spawn('ffmpeg',['-v','error','-y','-f','rawvideo','-pix_fmt','rgba','-s',`${W}x${H}`,'-r',FPS,'-i','-','-c:v','libx264','-preset','veryfast','-threads','1','-crf','26','-maxrate','3800k','-bufsize','9M','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',process.argv[3]],{stdio:['pipe','inherit','inherit']});
  for(let i=a;i<b;i++){frame(g,i/FPS);const d=c.data();if(!ff.stdin.write(Buffer.from(d)))await new Promise(r=>ff.stdin.once('drain',r))}ff.stdin.end();await new Promise(r=>ff.on('close',r))})();
