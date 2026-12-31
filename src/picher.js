const K=require('./kit'),L=require('./lib'),{cast,lib}=require('./scenes');
const {at,shape,line,pl,sm,box,fill,dot,bg,glow,ell,tube,rnd,mix,out,person,close,armTo,W,H,INK,TAU}=K,N=L.N;
const C=cast({ward:1,son:1}),{face,asks,two,group,stand,back,hold,play,eye,thing,place,town,water,map,number,calendar,search,years,use,TH,BG,P}=lib(C),{kid,mom,dad,you,child,boss}=C;
const GR='#8f8a78';
const shoes=d=>(t,u)=>{for(const s of [-1,1])at(s*130,0,1,s*.06,()=>{shape([[-95,-170,1],[70,-170,1],[80,0],[110,120],[70,190],[-70,190],[-105,110]],{f:'#4b3524',lw:12,sh:60});for(let i=0;i<4;i++)line([[-55,-120+i*52],[45,-112+i*52]],8,'#c9c2a4')});for(let i=0;i<50*d;i++)dot(-190+rnd(i,1)*380,200+((rnd(i,2)+t*.7)%1)*480,4+rnd(i,3)*8,i%3?GR:'#b9b49c')};
const hood=(x,y,r,w)=>at(x,y,1,r,()=>{person(0,-10,430,{...w,mouth:'smile',pose:{armL:[-2,-2.4],armR:[2,2.4],legL:[-.9,.2],legR:[.9,-.2]}});shape(sm(-230,-40,-200,30,0,56,200,30,230,-40,0,-8),{f:'#7a3a32',lw:12,sh:50})});
const tunnel=(who,lit=1)=>t=>{bg('#3b3220','#15110a');shape(sm(120,1700,150,700,540,420,930,700,960,1700),{f:'#0c0b08',lw:14});if(lit)glow(540,1000,620,'#d9cf90',.35);for(const x of [230,850])box(x-26,620,52,1090,{f:'#4b3b29',lw:10});box(180,570,720,70,{f:'#4b3b29',lw:10});if(who)person(540,1680,820,{...who,pose:{armR:[2.2+Math.sin(t*7)*.4,2.4]}})};
const dustOn=f=>(t,d,u)=>{f(t,d,u);for(let i=0;i<60;i++)dot((rnd(i,1)*W+t*40)%W,(rnd(i,2)*H+t*60)%H,3+rnd(i,3)*6,'rgba(190,184,160,.55)')};
const board=(t,d,u)=>{L.room('#5d6250','#3a382c');box(110,360,860,620,{f:'#26332b',lw:16});const g=K.g;g.font='170px Hand';g.textAlign='center';g.fillStyle='#d8d8c8';'CATDOG'.split('').forEach((c,i)=>at(300+(i%3)*240+Math.sin(t*4+i*2)*50*u,620+(i>2?210:0)+Math.cos(t*3+i)*50*u,1,Math.sin(t*3+i)*.7*u,()=>K.g.fillText(c,0,0)));person(540,1840,700,{...kid,back:1})};
const hollow=(o={})=>(t,d,u)=>{bg('#7f8a72','#bdb890');L.cloud(280,260,.9,'#c4c8b2');shape(pl(-60,860,1140,860,1140,2000,-60,2000),{f:'#4b4029',lw:12});for(let r=0;r<3;r++)for(let i=0;i<3;i++)shape(ell(170+i*370+(r%2)*60,1130+r*270,150,82,16),{f:'#090906',lw:11});for(let i=0;i<4;i++)tube([[150+i*250,1050],[230+i*230,1500]],[26,22],{f:'#090906',lw:8});const e=o.fall?out(u*1.6):0;at(540,mix(600,900,e),1,e*.2,()=>TH[o.th||'school'](o))};
exports.cast=C;exports.props={shoes,tunnel,hollow,board,hood};
exports.meta={country:'USA',city:'Picher, Oklahoma',geo:'United States of America',lon:-94.83,lat:36.99,music:'cello',say:{'Picher, Oklahoma.':'Pitcher, Oklahoma.','Picher Oklahoma.':'Pitcher, Oklahoma.','In 2006,':'In two thousand six,'}};
exports.shots=[
["You're eight,",face(kid,{bg:'room'})],
["and your mom asks you",asks(mom,kid)],
["to shake out your shoes.",thing(shoes(1),{s:1.3})],
["You've been on the hill.",place('day',{th:'pile',who:kid})],
["Every kid plays there.",(t,d,u)=>{BG.day(t);for(const [x,y,s] of [[230,980,.55],[830,960,.62]])at(x,y,s,0,()=>TH.pile());for(let i=0;i<3;i++)P.house(200+i*340,1420,1.1,'#8a8468')}],
["It's gray,",thing('pile',{bg:'day',s:1.1,y:900})],
["it's soft,",(t,d,u)=>{bg('#6b6a55','#2e2d22');armTo(540,1010,2.6,0,'cup',{sleeve:kid.c.f});shape(sm(350,930,440,850,540,820,650,860,740,930,540,980),{f:GR,lw:11,sh:60});for(let i=0;i<40;i++)dot(380+rnd(i,1)*330,960+((rnd(i,2)+t*.6)%1)*700,3+rnd(i,3)*6,GR)}],
["and you slide down it",(t,d,u)=>{bg('#7f8a72','#bdb890');L.cloud(260,240,1,'#a9ad94');shape([[-60,560,1],[1140,1560,1],[1140,2000,1],[-60,2000,1]],{f:GR,lw:14,sh:120,in:()=>{for(let i=0;i<120;i++)dot(rnd(i,1)*W,700+rnd(i,2)*1200,3+rnd(i,3)*6,i%2?'rgba(20,20,14,.4)':'rgba(240,236,214,.4)')}});const e=u*.75;hood(mix(170,850,e),mix(700,1270,e),.69,kid)}],
["on an old car hood.",use('moynaq',49,{child:'kid'})],
["Dad works",face(dad,{bg:'day',mouth:'talk'})],
["under the town.",tunnel(dad)],
["He digs up the lead.",(t,d,u)=>{bg('#3b3220','#15110a');for(let i=0;i<9;i++)at(200+(i%3)*330,560+Math.floor(i/3)*380,1.1,rnd(i)*3,()=>{shape(pl(-90,-40,-20,-100,80,-60,100,40,10,90,-80,60),{f:i%2?'#7b807c':'#5a5f5c',lw:11,sh:60});line([[-40,-20],[30,-50]],7,'#c9ccc2')})}],
["What's left",(t,d,u)=>{BG.day(t);at(mix(200,420,out(u)),1400,1.3,0,()=>{shape(pl(-300,-330,170,-330,210,-120,-300,-120),{f:'#5a5f44',lw:11,sh:60,shy:0});shape(sm(-290,-330,-160,-440,-40,-460,90,-420,165,-330),{f:GR,lw:10});box(250,-262,90,76,{f:'#aab08e',lw:7});shape(pl(210,-290,350,-290,420,-190,430,-90,210,-90),{f:'#5b2f2a',lw:11});for(const w of [-190,-40,320])shape(ell(w,-70,66,66,14),{f:'#1b1a16',lw:10})})}],
["goes on the hill.",(t,d,u)=>{BG.dusk(t);at(540,1080+140*(1-out(u)),1+.15*u,0,()=>TH.pile());for(let i=0;i<2;i++)P.house(170+i*740,1590,.8,'#6b4a38')}],
["Mom sweeps it",dustOn(stand(mom,{bg:'room',pose:{armR:[.5,.3],armL:[-.3,.6]}}))],
["off the table,",thing((t,u)=>{TH.bread();for(let i=0;i<70;i++)dot(-380+rnd(i,1)*760,-200+rnd(i,2)*420,4+rnd(i,3)*8,GR)},{bg:'table'})],
["off the bed,",(t,d,u)=>{BG.room();at(540,1240,1.05,0,()=>TH.bed({c:'#4d5a63'}));for(let i=0;i<90;i++)dot(90+rnd(i,1)*900,1180+rnd(i,2)*240,3+rnd(i,3)*7,GR)}],
["off you.",dustOn(face(kid,{bg:'room',look:[0,.6],s:2.9,y:720}))],
["At school,",place('day',{th:'school',y:1100})],
["the letters",board,{at:.2}],
["won't stay still.",face(kid,{bg:'room2',wide:1,veins:1,look:[.5,-.3],s:2.9}),{shake:10}],
["The teacher says",face(boss,{bg:'room2',mouth:'talk',brow:-.3})],
["you're just slow.",back(kid,{bg:'room2'})],
["Then the miners leave,",thing('sign',{bg:'dusk',text:'CLOSED',y:1000,s:1.2})],
["and the water rises",(t,d,u)=>{tunnel(0,0)(t);L.water(mix(1600,760,u),'#4f8596','#1f434f',t)}],
["in the dark.",(t,d,u)=>{bg('#1d2220','#050605');L.water(mix(700,300,u),'#33525a','#0c1a1e',t);for(const x of [200,860])box(x-26,-40,52,2000,{f:'rgba(40,32,22,.6)',lw:9})},{z1:1.15}],
["When you turn twenty-five,",face(C.young,{bg:'day'})],
["the creek",(t,d,u)=>{BG.forest(t);L.water(1080,'#4f8596','#1f434f',t)}],
["turns orange.",(t,d,u)=>{BG.forest(t);L.water(1080,'#c9702a','#5a2a10',t)},{z1:1.12}],
["Because this",(t,d,u)=>{bg('#2a2a20','#0d0d09');armTo(540,1010,2.6,0,'cup',{sleeve:C.young.c.f});shape(sm(350,930,440,850,540,820,650,860,740,930,540,980),{f:GR,lw:11,sh:60})}],
["was never sand.",thing('pile',{bg:'dark',s:1.15,y:900})],
["It's lead.",thing((t,u)=>{TH.pile({c:'#3f8a30',gl:.8})},{bg:'neon',s:1.15,y:900}),{shake:18}],
["And you've been breathing it",face(C.young,{bg:'neon',wide:1,veins:1,mouth:'o'})],
["since you were born.",thing('pile',{bg:'night',gl:.5,y:950,s:.9})],
...years(you,{bg:'room',years:place('night',{th:'pile',y:1100}),only:place('night',{th:'pile',gl:.6,grow:1,y:1100}),begin:(t,d,u)=>{hollow({c:'#3a2f26'})(t,d,u);glow(540,1400,900,N,.5)}}),
["You're forty,",face(you,{bg:'nightroom'})],
["and your son",two(you,child,{bg:'room'})],
["comes home gray.",dustOn(stand(child,{bg:'day',mouth:'smile'}))],
["You shake out his shoes.",thing(shoes(1.4),{bg:'dark',s:1.35})],
["Then a nurse",face(mom,{bg:'room2',hair:'bun',c:{f:'#b9b8a4',col:1,btn:1},look:[0,.6]})],
["tests his blood.",thing((t,u)=>{shape([[-70,-330,1],[70,-330,1],[70,200],[0,280],[-70,200]],{f:'rgba(210,220,205,.25)',lw:12,in:()=>fill(pl(-90,mix(200,-160,out(u*1.5)),90,mix(200,-160,out(u*1.5)),90,300,-90,300),'#8a1f1a')});box(-86,-380,172,64,{f:'#7a3a32',lw:10})},{bg:'pale',hand:mom,hy:1180})],
["One in three kids tested",(t,d,u)=>{BG.room2();[C.kid,child,C.sib].forEach((w,i)=>close(210+i*330,860,1.35,{...w,age:'kid',look:[0,0],...(i===1&&u>.4?{skin:'#4f8a3c'}:{})}));if(u>.4)glow(540,860,420,N,.5)}],
["is poisoned.",face(child,{bg:'neon',look:[0,0],wide:.9}),{shake:12}],
["He asks you",two(you,child,{bg:'room2',b:{mouth:'talk'}})],
["if he can still go",face(child,{bg:'day',mouth:'talk',look:[.2,-.5]})],
["to the hill.",place('dusk',{th:'pile',who:child})],
["And the creepiest part?",(t,d,u)=>L.creep({f:{...you},gl:N}),{z0:1,z1:1.2,cy:720}],
["The whole town",town({bg:'day'})],
["was hollow.",hollow()],
["In 2006,",number('2006')],
["engineers found",two(boss,{...dad,must:1},{bg:'day'})],
["that almost nine in ten",number('9 in 10')],
["buildings could fall in.",hollow({fall:1,th:'church'}),{shake:16}],
["Even the school.",hollow({fall:1}),{shake:16}],
["So people were paid",thing('money',{bg:'table',s:1.6})],
["to leave.",town({bg:'dusk',gone:1})],
["But the hills",place('dusk',{th:'pile',gl:.3})],
["are still there.",place('night',{th:'pile',gl:.6,who:child}),{z1:1.15}],
...search('Picher Oklahoma'),
];
