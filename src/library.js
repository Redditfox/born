// node src/library.js [file] : one picture of everything in scenes.js
const {createCanvas}=require('@napi-rs/canvas'),fs=require('fs');
const K=require('./kit'),L=require('./lib'),M=require('./scenes');
const C=M.cast({ward:1}),G=M.cast({ward:0,girl:1}),Q=M.lib(C),q=M.lib(G);const l=[];
const a=(n,f)=>l.push([n,f]);
for(const b of Object.keys(M.BG))a('bg '+b,Q.face(C.kid,{bg:b,s:1.6,y:900}));
for(const n of Object.keys(M.TH))a('th '+n,Q.thing(n,{text:n==='sign'?'DANGER':n==='grave'?'1931':n==='news'?['LEAD IN','BLOOD']:n==='bottle'?'LEAD':'',hand:n==='letter'?C.kid:0,on:1}));
a('asks',Q.asks(C.mom,C.kid));a('two',q.two(G.you,G.child));a('group',Q.group([C.mom,C.kid,C.dad,C.sib]));a('stand',q.stand(G.kid,{bg:'day'}));a('back',Q.back(C.kid,{bg:'desert'}));a('hold',Q.hold(C.dad,C.kid,{bg:'day'}));a('walk',Q.walk(C.kid,{bg:'field'}));a('run',q.walk(G.young,{bg:'night',run:1}));a('play',Q.play([C.kid,C.sib,G.kid],{bg:'day',on:'pile'}));a('eye',Q.eye(C.kid,{refl:'pile',rs:.35}));a('sleep',Q.sleep(C.kid));a('sleep hand',Q.sleep(G.child,{shake:1,hand:G.you}));
a('many',Q.many('grave',12));a('place',Q.place('day',{th:'pile',who:C.kid}));a('town',Q.town());a('town night gone',Q.town({night:1,gone:1}));a('water',Q.water({th:'church'}));a('gas',Q.gas({th:'church'}));a('smoke',Q.smoke({th:'volcano'}));a('crack',Q.crack({th:'church'}));a('map',Q.map({spots:9}));a('number',Q.number('86%'));a('calendar',Q.calendar(1986,'may',12));
for(const [e,n] of [['nyos',2],['nyos',12],['nyos',41],['nyos',45],['nyos',53],['moynaq',16],['moynaq',22],['moynaq',29],['moynaq',49],['moynaq',51],['ottawa',1],['ottawa',28],['ottawa',29],['ottawa',35]])a(`use ${e} ${n}`,q.use(e,n));
const cols=12,tw=190,th=338,S=createCanvas(cols*tw,Math.ceil(l.length/cols)*th),x=S.getContext('2d'),c=createCanvas(1080,1920),g=c.getContext('2d');
l.forEach(([n,f],i)=>{g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;K.begin(g,3,i+1);try{f(1,1.6,.6)}catch(e){console.log('ERR',n,e.message)}L.post(g,3);x.drawImage(c,(i%cols)*tw,Math.floor(i/cols)*th,tw-3,th-3);x.fillStyle='#ff0';x.font='17px sans-serif';x.fillText(n,(i%cols)*tw+5,Math.floor(i/cols)*th+18)});
fs.writeFileSync(process.argv[2]||'out/library.jpg',S.toBuffer('image/jpeg',88));console.log(l.length)
