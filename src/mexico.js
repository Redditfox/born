const K=require('./kit'),L=require('./lib'),{cast,lib}=require('./scenes');
const {at,shape,line,pl,sm,box,fill,dot,bg,glow,ell,tube,rnd,mix,mc,cl,out,person,close,armTo,W,H,INK,TAU}=K,N=L.N;
const C=cast({ward:2,girl:0,son:1,skin:'dark',kid:{hair:'short',c:{f:'#8a5a34'}},mom:{hair:'wave',c:{f:'#4a5a5c',k:'floral',c2:'#b9a58c'}},dad:{c:{f:'#5a5a44',col:1,btn:1}},you:{c:{f:'#3f5a5c',col:1,btn:1}},child:{c:{f:'#8a7a3a'}}}),{face,asks,two,group,stand,back,hold,walk,play,sleep,eye,thing,place,town,many,number,calendar,search,years,use,TH,BG,P}=lib(C),{kid,mom,dad,young,you,child,sib,boss,gran}=C;
const marble=(r)=>(t,u)=>at(0,0,1,r||0,()=>{shape(ell(0,0,230,230,28),{f:'#4f8596',lw:14,sh:110});shape(sm(-170,-60,-40,-140,120,-60,160,70,20,20,-90,70),{f:'#c9a24a',lw:8});fill(ell(-80,-110,46,28,12),'rgba(255,255,255,.6)')});
const tilt=(a,f)=>(t,d,u)=>{const q=typeof a==='function'?a(t,u):a;at(540,960,1.12,q,()=>{K.g.translate(-540,-960);f(t,d,u)})};
const roll=(a,x0,x1,o={})=>(t,d,u)=>{tilt(a,()=>{BG.room();box(700,420,210,300,{f:'#7a6a44',lw:12});box(725,445,160,250,{f:'#8fa8a0',lw:7});const e=u*u,x=mix(x0,x1,e);shape(ell(x,1560,80,18,14),{f:'rgba(0,0,0,.35)',lw:0});at(x,1490,.3,0,()=>marble((x-x0)/70)(t,u))})(t,d,u)};
const casa=(x,y,s,c,r=0)=>at(x,y,s,r,()=>{box(-130,-520,260,520,{f:c,lw:11,sh:60,shy:0});box(-144,-546,288,36,{f:'#c9b98a',lw:8});for(let q=0;q<3;q++)for(const k of [-1,1])box(k*62-30,-470+q*130,60,84,{f:'#2a3234',lw:8});box(-34,-96,68,96,{f:'#3a2a1c',lw:8})});
const COL=['#a9604a','#b98a4a','#7a8a7a','#9a5a5c','#6a8090'];
const calle=(o={})=>(t,d,u)=>{(o.bg||(()=>{bg('#8fa0a0','#d8c9a0');L.sun(850,250,76,t);L.cloud(240,260,.9,'#d8d4bc')}))(t);const k=o.sh?Math.sin(t*16)*.05*o.sh:0;for(let i=0;i<5;i++)casa(110+i*218,1400,1+.14*(i%2),COL[i],[.05,-.06,.03,.08,-.04][i]*(o.k??1)+k*(i%2?1:-1));L.ground(1390,'#7a705c',{c2:'#2f2a20'})};
const iglesia=(t,d,u)=>{bg('#8fa0a0','#d8c9a0');L.cloud(240,300,.9,'#d8d4bc');at(540,1420,1.55,.07,()=>{box(-250,-360,500,360,{f:'#a99a7c',lw:10,sh:70,shy:0});for(const s of [-1,1]){box(s*200-70,-560,140,560,{f:'#b5a684',lw:10,sh:30});shape(sm(s*200-76,-556,s*200-60,-640,s*200,-680,s*200+60,-640,s*200+76,-556),{f:'#8a7a5c',lw:10})}shape([[-60,0,1],[-60,-130],[0,-190],[60,-130],[60,0,1]],{f:'#2a2018',lw:9});shape(ell(0,-270,50,50,16),{f:'#2a3234',lw:9})});L.ground(1400,'#7a705c',{c2:'#2f2a20'})};
const pyr=(x,y,s)=>at(x,y,s,0,()=>{for(let i=0;i<4;i++)box(-330+i*70,-130*(i+1),660-i*140,136,{f:mc('#9a8a68','#7a6a4c',i/4),lw:12,sh:50});box(-60,-520,120,520,{f:'#b5a684',lw:10});for(let i=1;i<13;i++)line([[-58,-i*40],[58,-i*40]],5);for(const q of [-90,20])box(q,-620,74,110,{f:'#8a3a2c',lw:10})});
const ship=(t)=>{bg('#c98a5a','#e0c48a');L.sun(820,300,80,t);at(540,1080+Math.sin(t*2)*14,1.2,Math.sin(t*2)*.03,()=>{for(const [x,h] of [[-190,460],[20,600],[220,420]]){line([[x,-60],[x,-h]],18,'#4b3b29');shape(sm(x-110,-h+50,x+110,-h+50,x+150,-h*.55,x+104,-150,x-104,-150,x-70,-h*.55),{f:'#d8d0b0',lw:11,sh:50});line([[x-60,-h*.55],[x+110,-h*.55]],14,'#8a2f24');line([[x+26,-h*.55-80],[x+26,-h*.55+80]],14,'#8a2f24')}shape(sm(-360,-110,-330,-60,0,-40,300,-70,390,-170,330,60,200,120,-220,120,-320,40),{f:'#6b4a30',lw:13,sh:70})});L.water(1130,'#4f8596','#1f434f',t)};
const aztec=(t)=>{bg('#c98a5a','#e0c48a');L.sun(820,300,80,t);L.water(1060,'#4f8596','#1f434f',t);shape(ell(540,1230,440,90,20),{f:'#6d6a44',lw:11});pyr(540,1230,.95);for(const x of [190,880])box(x-46,1150,92,70,{f:'#b5a684',lw:9})};
const layers=(n)=>(t,d,u)=>{bg('#8fa0a0','#d8c9a0');for(let i=0;i<5;i++)casa(110+i*218,560,.72,COL[i],[.05,-.06,.03,.08,-.04][i]);shape(pl(-60,555,1140,555,1140,2000,-60,2000),{f:'#5b4a30',lw:12});if(n>0){pyr(320,1250,.72);at(800,1240,1,0,()=>{box(-120,-170,240,170,{f:'#9a8a68',lw:11});box(-90,-250,180,84,{f:'#8a7a58',lw:11})})}if(n>1){shape(pl(-60,1290,1140,1290,1140,2000,-60,2000),{f:'#2f5560',lw:12});for(let i=0;i<9;i++)line(sm(-40,1380+i*70,260,1360+i*70+Math.sin(t*2+i)*9,560,1386+i*70,860,1362+i*70,1140,1384+i*70),7,'rgba(160,200,200,.35)')}};
const angel=(n,o={})=>(t,d,u)=>{const m=typeof n==='function'?n(u):n;bg('#8fa0a0','#d8c9a0');L.cloud(230,420,.8,'#d8d4bc');const y=1420-m*16;L.ground(1480,'#7a705c',{c2:'#2f2a20'});for(let i=0;i<Math.floor(m)+3;i++)box(540-180-i*20,y+i*18,360+i*40,26,{f:i<3?'#c9c2a4':'#a9a284',lw:6});box(430,y-130,220,140,{f:'#b5a684',lw:11,sh:40});box(500,y-840,80,720,{f:'#c9c2a4',lw:11,sh:26,shy:0});box(476,y-872,128,40,{f:'#b5a684',lw:10});at(540,y-880,1,0,()=>{for(const s of [-1,1])shape(sm(s*16,-120,s*120,-230,s*190,-200,s*150,-110,s*60,-60),{f:'#d8b04a',lw:10});shape(sm(-30,-130,30,-130,62,0,-62,0),{f:'#c9a24a',lw:10});dot(0,-160,34,'#c9a24a');line([[24,-120],[70,-230]],16,'#c9a24a')});if(o.gl)glow(540,y-900,420,'#ffe9a0',.45);if(o.who)person(860,1690,420,{...o.who,back:1})};
const tower=(o={})=>(t,d,u)=>{bg('#3a2f22','#12100b');for(let i=0;i<30;i++)shape(ell(rnd(i,1)*W,rnd(i,2)*H,14+rnd(i,3)*24,10+rnd(i,3)*14,7),{f:'#4b3d28',lw:4});if(o.gl)glow(540,1050,820,N,o.gl);const m=o.grow?cl(u*1.5):1;for(let r=0;r<8;r++)for(let i=0;i<6;i++){if((7-r)/8>m)continue;const a=(i+.5*(r%2)-2.5)/3.1;at(540+Math.sin(a*1.25)*380,500+r*165,.34*(.72+.28*Math.cos(a*1.25)),0,()=>TH.skull())}};
const dig=(t,d,u)=>{bg('#4b3d28','#1f180e');shape(ell(540,1250,470,330,24),{f:'#171009',lw:14});for(let i=0;i<3;i++)at(400+i*140,1290+(i%2)*60,.34,(i-1)*.3,()=>TH.skull());for(let i=0;i<2;i++){const k=Math.sin(t*5+i*2);person(150+i*780,1200,720,{...[dad,boss][i],hair:'cap',sc:'#c9a24a',pose:{armR:i?[-.2,-.1]:[.7+k*.2,1],armL:i?[-.7-k*.2,-1]:[-.2,-.1]}})}};
const mud=(t,d,u)=>{bg('#8fa0a0','#d8c9a0');for(let i=0;i<5;i++)casa(110+i*218,1130+30*Math.sin(t*3+i*1.3)+u*60,.95,COL[i],Math.sin(t*3+i*1.3)*.09);shape([[-60,1100,1],...Array.from({length:9},(_,i)=>[i*140-20,1110+u*40+30*Math.sin(t*3+i*.9)]),[1140,1100,1],[1140,2000,1],[-60,2000,1]],{f:K.grad('#6b5030','#2a1c0e',0,1100,0,1920),lw:13})};
exports.cast=C;exports.props={marble,tilt,roll,casa,calle,iglesia,aztec,layers,angel,tower,mud};
exports.meta={cover:['This city','is sinking'],country:'MEXICO',city:'Mexico City',geo:'Mexico',lon:-99.13,lat:19.43,music:'piano',say:{'In 2015,':'In twenty fifteen,'}};
exports.shots=[
["You're eight,",face(kid,{bg:'room'})],
["and your mom asks you",asks(mom,kid)],
["to pick up your marble.",thing(marble(),{bg:'wood',s:1.1})],
["You put it on the floor.",roll(.05,300,302)],
["It rolls away.",roll(.07,300,900)],
["Nobody touched it.",face(kid,{bg:'room',look:[.9,.6],brow:.6})],
["Your house is crooked.",(t,d,u)=>{bg('#8fa0a0','#d8c9a0');L.ground(1400,'#7a705c',{c2:'#2f2a20'});casa(540,1440,1.8,COL[0],.09)}],
["So is your street.",calle()],
["So is the church.",iglesia],
["Dad says the city is tired.",face(dad,{bg:'room',mouth:'talk',look:[-.6,.3]})],
["Under your street,",layers(0)],
["there used to be a lake.",t=>{bg('#c98a5a','#e0c48a');L.sun(820,300,80,t);L.water(900,'#4f8596','#1f434f',t)}],
["The Aztecs built a city on it.",aztec],
["Then the Spanish came",ship],
["and built on top of that.",layers(2)],
["Now millions of people",town({bg:'dusk'})],
["drink the water",thing((t,u)=>{shape([[-130,-260,1],[130,-260,1],[104,260,1],[-104,260,1]],{f:'#a9b8b4',lw:13});shape([[-118,-120,1],[118,-120,1],[100,246,1],[-100,246,1]],{f:'#4f8596',lw:8})},{bg:'table',s:1.35})],
["from under the ground.",layers(2),{z0:1.15,z1:1.35,cy:1400}],
["So the ground goes down.",(t,d,u)=>{calle({k:1+u})(t,d,u)},{shake:8}],
["There's a golden angel",angel(0,{gl:1}),{z0:1.35,z1:1.2,cy:640}],
["in the middle of the city.",angel(0)],
["They had to add steps",angel(u=>u*14)],
["to reach her.",angel(14,{who:kid})],
["Fourteen of them.",number('14')],
["She didn't move.",angel(14),{z0:1.2,z1:1.4,cy:640}],
["You did.",face(kid,{bg:'dark',wide:1}),{shake:10}],
["When you turn ten,",calendar(1985,'September',19,{first:0})],
["the earth shakes.",calle({sh:1}),{shake:30}],
["The old lake bed",layers(2),{z0:1.3,z1:1.3,cy:1500,shake:20}],
["shakes like jelly.",mud,{shake:16}],
["Hundreds of buildings fall.",(t,d,u)=>{bg('#8f8a78','#c9b98a');for(let i=0;i<5;i++)casa(110+i*218,1400+out(u*1.4-i*.1)*330,1,COL[i],out(u*1.4-i*.1)*(i%2?.5:-.5));L.ground(1390,'#7a705c',{c2:'#2f2a20'});L.puffs(540,1380,1000,260,14,t,'#a99a80',{r:1.3})},{shake:26}],
["Because this",face(kid,{bg:'dark',wide:1,veins:1})],
["isn't solid ground.",calle({k:1.8})],
["It's mud.",mud,{z1:1.2}],
...years(you,{bg:'room',years:calle({bg:t=>{bg('#141d24','#28342f');L.stars(60,500);L.moon(850,230,64)}}),only:(t,d,u)=>layers(2)(t,d,u),begin:(t,d,u)=>{layers(2)(t,d,u);glow(540,1250,760,N,.6)}}),
["You're forty,",face(you,{bg:'nightroom'})],
["and your son",two(you,child,{bg:'room'})],
["puts a marble on the floor.",roll(.09,300,302)],
["This time, it rolls faster.",roll(.13,250,1250),{shake:6}],
["And the creepiest part?",(t,d,u)=>L.creep({f:{...you},gl:N}),{z0:1,z1:1.2,cy:720}],
["In 2015,",number('2015')],
["they dig under an old house.",dig],
["They find a tower.",tower({grow:1})],
["It's made of skulls.",tower({gl:.4}),{z0:1,z1:1.25,shake:10}],
["More than six hundred.",number('600+')],
["Men, women and children.",many('skull',12,{bg:'dark',cols:4,s:.5})],
["And it was there",tower({gl:.5})],
["the whole time.",tower({gl:.5}),{z0:1.2,z1:1.4}],
["Right under the street.",(t,d,u)=>{layers(1)(t,d,u);fill(pl(-60,570,1140,570,1140,2000,-60,2000),'#33281a');for(let r=0;r<6;r++)for(let i=0;i<5;i++)at(300+i*120+(r%2)*30,880+r*150,.27,0,()=>TH.skull());glow(540,1250,620,N,.45)}],
...search('Mexico City skull tower'),
];
exports.hook=[
["This city is sinking.",(t,d,u)=>{calle({k:1.9,bg:()=>{bg('#3a2f33','#a9684a')}})(t,d,u);shape([[-60,1330-u*170,1],...Array.from({length:9},(_,i)=>[i*140-20,1330-u*170+22*Math.sin(t*3+i)]),[1140,1330-u*170,1],[1140,2000,1],[-60,2000,1]],{f:K.grad('#6b5030','#1f1409',0,1150,0,1920),lw:13})},{z0:1.05,z1:1.2,cy:1200,shake:18}],
["And something is under it.",(t,d,u)=>{layers(1)(t,d,u);fill(pl(-60,570,1140,570,1140,2000,-60,2000),'#2b2115');glow(540,1350,300+500*u,N,.6);for(const s of [-1,1])at(540+s*120,1280,1,0,()=>{glow(0,0,130,N,.9);dot(0,0,34,'#d8ffc0')})},{z0:1,z1:1.15,shake:10}],
];
