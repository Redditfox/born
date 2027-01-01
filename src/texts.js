const V=process.argv[2],v=require('./'+V);
const say=v.meta.say||{};
const C=v.shots.map(s=>({t:s[0],s:say[s[0]]||s[0]}));const seg=[];let cur=[];const wc=a=>a.reduce((n,i)=>n+C[i].s.split(' ').length,0);
const brk=/^(Years go by|You're forty|And the creepiest|See for yourself|When you turn|One morning|Because this|You wake up|Next summer|In the middle|In 1968|There's another)/;
C.forEach((c,i)=>{if(cur.length&&brk.test(c.t)&&/[.?!]$/.test(C[i-1].t)&&!(/^You're forty/.test(c.t)&&0)){seg.push(cur);cur=[]}cur.push(i);if(/[.?!]$/.test(c.t)&&(wc(cur)>=17||/creepiest|the beginning/.test(c.t))){seg.push(cur);cur=[]}});if(cur.length)seg.push(cur);
for(let i=1;i<seg.length;i++)if(wc(seg[i])<9&&!/creepiest|See for/.test(C[seg[i][0]].t)&&!/creepiest/.test(C[seg[i-1][0]].t)){seg[i-1].push(...seg[i]);seg.splice(i,1);i--}
const T=s=>s.charAt(0)+s.slice(1).toLowerCase();
console.log(JSON.stringify({country:v.meta.country==='USA'?'The United States.':T(v.meta.country)+'.',city:say[v.meta.city+'.']||v.meta.city+'.',music:{name:v.meta.music,...require('../music/tracks.json')[v.meta.music]},...(v.hook&&{hook:v.hook.map(h=>h[0])}),chunks:C,seg}));
