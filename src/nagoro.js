const K=require('./kit'),L=require('./lib'),{cast,lib}=require('./scenes');
const {at,shape,line,pl,sm,box,fill,dot,bg,glow,ell,tube,rnd,mix,mc,cl,out,person,close,armTo,W,H,INK,TAU}=K,N=L.N;
const C=cast({ward:2,girl:1,son:0,kid:{c:{f:'#a14a3a'}},mom:{hair:'bun',c:{f:'#4a5a6c',apron:'#b9b18a'}},dad:{hair:'short',c:{f:'#5a5040',col:1,btn:1}},child:{hair:'bob',c:{f:'#8a7a3a'}},you:{hair:'bun'},gran:{hair:'bun',hc:'#b9b5a0',c:{f:'#4a3f4c'}},sib:{c:{f:'#3f5a66'}}}),{face,asks,two,group,stand,back,hold,walk,play,eye,thing,place,town,many,number,search,years,use,TH,BG,P}=lib(C),{kid,mom,dad,young,you,child,sib,boss,gran}=C;
const CL='#d2c6a2',VC=['#4a5a6c','#7a3a32','#46503a','#6b5434','#5a4a5c','#8a7a3a','#3f5a66','#6b3f3a'];
const valley=t=>{bg('#8a948a','#c3c5a6');L.cloud(250,250,.9,'#d3d5c0');shape(pl(-60,300,240,620,420,1100,-60,1300),{f:'#3c4a38',lw:10});shape(pl(1140,240,860,560,640,1080,1140,1300),{f:'#33412f',lw:10});shape(pl(-60,1080,1140,1060,1140,2000,-60,2000),{f:'#6f7248',lw:8});for(let i=0;i<16;i++){const s=i%2;L.tree(s?820+rnd(i,1)*260:10+rnd(i,1)*230,820+rnd(i,2)*300,.5)}};
// cloth doll: face, and whole figure about 640 tall, centred on the hips
const dface=(s=1,o={})=>at(0,0,s,o.tilt||0,()=>{shape(ell(0,0,100,112,20),{f:CL,lw:11/s**.3,sh:40});if(o.hat==='straw'){shape(ell(0,-70,178,40,16),{f:'#b9a060',lw:10});shape(sm(-90,-76,-66,-164,0,-184,66,-164,90,-76),{f:'#c4ac6c',lw:10,sh:30})}else if(o.hat==='cap'){shape(sm(-104,-44,-92,-116,0,-138,92,-116,104,-44),{f:o.hc||'#33404a',lw:10,sh:30})}else if(o.hat==='scarf')shape(sm(-112,20,-122,-70,-60,-136,60,-136,122,-70,112,20,84,-50,0,-78,-84,-50),{f:o.hc||'#7a3a32',lw:10});else shape(sm(-106,0,-112,-80,-50,-132,50,-132,112,-80,106,0,80,-58,0,-74,-80,-58),{f:o.hc||'#2a2620',lw:9});for(const q of [-1,1]){dot(q*38,-8,15,INK);dot(q*38-4,-12,4,'#d8d2b4');line([[q*38-9,-17],[q*38+9,1]],3,CL)}line(sm(0,4,8,30,-4,36),5,'#6b5d3c');line(sm(-34,62,0,70,34,60),6);for(let i=-2;i<3;i++)line([[i*15,54],[i*15+2,76]],4)});
const doll=(c,o={})=>{const sit=o.sit;if(sit){tube([[-44,20],[-60,150],[-56,300]],[62,54,44],{f:'#4b4638',lw:10});tube([[44,20],[60,150],[56,300]],[62,54,44],{f:'#4b4638',lw:10})}else for(const s of [-1,1])tube([[s*44,20],[s*50,300]],[62,46],{f:'#4b4638',lw:10});for(const s of [-1,1]){const a=o.up&&s>0;tube(a?[[90,-180],[170,-260],[190,-390]]:[[s*92,-180],[s*136,-60],[s*(sit?70:128),50]],[52,46,40],{f:c,lw:10});dot(a?190:s*(sit?70:128),a?-400:62,25,CL);}shape(sm(-104,-210,0,-232,104,-210,112,-60,106,60,-106,60,-112,-60),{f:c,lw:11,sh:60});line([[0,-200],[0,50]],6);for(let i=0;i<3;i++)dot(0,-150+i*66,9,CL);box(-34,-250,68,40,{f:CL,lw:8});at(0,-334,1,o.tilt||0,()=>dface(1,o))};
const D=(x,y,s,i,o={})=>at(x,y,s,0,()=>doll(VC[i%8],{hat:['straw','cap','scarf',0][i%4],hc:VC[(i+3)%8],tilt:(rnd(i)-.5)*.24,...o}));
const bigD=(o={})=>(t,d,u)=>{(o.bg||BG.dark)(t);if(o.gl)glow(540,820,900,N,o.gl);shape(sm(80,2000,130,1420,360,1290,720,1290,950,1420,1000,2000),{f:o.c||'#6b5434',lw:14,sh:90});box(460,1170,160,150,{f:CL,lw:11});at(540,800,3.6,o.tilt??0,()=>dface(1,o))};
const bus=(x,y,s=1)=>at(x,y,s,0,()=>{box(-400,-330,800,330,{f:'#a9905a',lw:13,sh:90,shy:0});box(-400,-150,800,40,{f:'#7a3a32',lw:8});for(let i=0;i<5;i++)box(-360+i*132,-290,108,110,{f:'#a9b8b0',lw:8});box(310,-290,70,260,{f:'#5d6250',lw:8});for(const w of [-250,230])shape(ell(w,10,74,74,14),{f:'#1b1a16',lw:12})});
const stop=(t,n=4,o={})=>{valley(t);box(180,1000,720,40,{f:'#4b3b29',lw:11});for(const x of [200,850])box(x,1030,34,470,{f:'#5b4630',lw:10});box(170,1380,740,46,{f:'#6b5434',lw:11});for(let i=0;i<n;i++)D(290+i*165,1390,.72,i+1,{sit:1,...o});at(970,1330,.55,0,()=>TH.sign({text:'BUS',c:'#d8d2b4'}))};
const klass=(n,o={})=>(t,d,u)=>{L.room('#6b7260','#4b3b29');box(150,330,780,470,{f:'#26332b',lw:16});for(let i=0;i<3;i++)line([[230,450+i*100],[620+i*60,450+i*100]],7,'#a9b0a0');if(o.gl)glow(540,1100,900,N,o.gl);if(o.teach!==0)D(820,960,.95,1,{hat:0,up:1});for(let i=0;i<n;i++){const x=200+(i%4)*225,y=1290+Math.floor(i/4)*300;if(o.people)close(x,y-60,.72,{...[kid,sib,{...kid,hair:'short',c:{f:'#3f5a66'}},child][i%4],mouth:'smile'});else D(x,y+30,.62,i,{hat:[0,'cap'][i%2]});box(x-100,y+40,200,40,{f:'#8a6a3c',lw:10});for(const q of [-84,64])box(x+q,y+80,22,120,{f:'#5b4630',lw:8})}};
const crow=(x,y,s,t,i)=>at(x,y,s,0,()=>{const k=Math.sin(t*10+i)*40;shape(sm(-90,0,-30,-36,50,-30,90,-6,50,26,-30,30),{f:'#1b1b1a',lw:8});shape(pl(-30,-14,30,-14,-30,-110+k,-80,-90+k),{f:'#23231f',lw:8});fill(pl(84,-14,130,0,84,8),'#b9a060');dot(60,-10,6,'#d8d2b4')});
const sew=(w,o={})=>(t,d,u)=>{BG.table();at(540,760,2.3,Math.sin(t)*.02,()=>dface(1,{hat:o.hat??'straw'}));const k=Math.sin(t*6)*30;armTo(760+k,1010+k*.4,1.9,-.55,'pinch',{skin:w.skin,sleeve:w.c.f});line([[690+k,900+k*.4],[610,905]],6,'#d8d2b4')};
const dfield=(n,o={})=>(t,d,u)=>{(o.bg||valley)(t);const m=o.grow?Math.ceil(n*cl(u*1.5)):n;for(let i=0;i<m;i++){const r=Math.floor(i/5);D(130+(i%5)*205+(r%2)*60,1190+r*210,.5+r*.06,i)}if(o.gl)glow(540,1300,850,N,o.gl)};
const fisher=t=>{valley(t);L.water(1420,'#4f8596','#1f434f',t);D(420,1330,1,0,{sit:1});tube([[500,1300],[860,1010]],[14,8],{f:'#7a5a34',lw:7});line([[860,1010],[880,1560]],4)};
exports.cast=C;exports.props={valley,dface,doll,D,bus,klass,crow,dfield};
exports.meta={country:'JAPAN',city:'Nagoro',geo:'Japan',z:2.1,lon:134.02,lat:33.86,music:'box',say:{'Nagoro.':'Nah-goh-roh.','Nagoro doll village.':'Nah-goh-roh doll village.','In 2012,':'In twenty twelve,'}};
exports.shots=[
["You're eight,",face(kid,{bg:'room'})],
["and your mom asks you",asks(mom,kid)],
["to wave at the neighbors.",t=>{valley(t);const k=Math.sin(t*9)*.3;person(540,1640,820,{...kid,back:1,pose:{armR:[2.6+k,2.9+k],armL:[-.2,-.1]}})}],
["They all wave back.",t=>{valley(t);[gran,dad,sib,mom].forEach((w,i)=>{const k=Math.sin(t*9+i)*.3;person(160+i*255,1600,w.age==='teen'?700:800,{...w,mouth:'smile',pose:{armR:[2.5+k,2.8+k],armL:[-.2,-.1]}})})}],
["Your village is tiny.",t=>{valley(t);for(let i=0;i<5;i++)P.house(180+i*185,1260+(i%2)*190,.85,i%2?'#8a7a5c':'#6b4a38')}],
["One road.",t=>{valley(t);shape(sm(470,1070,560,1070,640,1400,820,2000,180,2000,420,1400),{f:'#8a8468',lw:11})}],
["One school.",t=>{valley(t);at(540,1180,1,0,()=>TH.school({c:'#8a7a5c'}))}],
["One bus.",t=>{valley(t);bus(540+Math.sin(t*20)*2,1500)}],
["Then a family",t=>{valley(t);[dad,mom,sib].forEach((w,i)=>person(290+i*250,1620,w.age==='teen'?680:800,{...w,back:1}))}],
["gets on the bus.",(t,d,u)=>{valley(t);bus(mix(480,620,u),1500)}],
["Then another.",(t,d,u)=>{BG.dusk(t);bus(mix(480,900,u),1500)}],
["The city has jobs.",t=>{P.street(t);L.ground(1250,'#5b574a',{c2:'#2a281f'})}],
["The village has mountains.",valley],
["When you turn eighteen,",face(young,{bg:valley})],
["you get on the bus too.",(t,d,u)=>{valley(t);bus(mix(540,760,u),1500);person(200,1700,620,{...young,back:1})}],
["You wave.",t=>{valley(t);const k=Math.sin(t*9)*.3;person(540,1640,980,{...young,pose:{armR:[2.6+k,2.9+k],armL:[-.2,-.1]}})}],
["Hardly anyone waves back.",t=>{valley(t);for(let i=0;i<3;i++)P.house(240+i*300,1400,1.2,'#6b5f4a')}],
["Years later,",place('snow',{th:(t,u)=>P.house(0,150,2.1,'#6b5f4a'),y:1000})],
["a woman moves home",t=>{valley(t);person(540,1620,900,{...you,hair:'bob',back:1});at(760,1560,.34,0,()=>{line(sm(-120,-150,-90,-240,90,-240,120,-150),20);box(-280,-150,560,370,{f:'#6b4a30',lw:20})})}],
["to care for her father.",two({...gran,hair:'bald',hc:'#b9b5a0',must:0},{...you,hair:'bob'},{bg:'room'})],
["She makes a scarecrow",sew({...you})],
["for the field.",t=>{BG.field(t);D(540,1430,1.5,0);for(let i=0;i<4;i++)crow(180+i*240+Math.sin(t*2+i)*40,520+(i%2)*160,.9,t,i)}],
["She gives it his face.",bigD({bg:valley,hat:'straw'}),{z1:1.16}],
["Then a neighbor dies.",thing('grave',{bg:'dusk',s:1.3})],
["So she makes the neighbor.",sew({...you},{hat:'scarf'})],
["And the next one.",t=>{valley(t);D(340,1430,1.25,2);D(740,1430,1.25,1)}],
["And the next one.",t=>{valley(t);for(let i=0;i<4;i++)D(170+i*245,1430,.95,i+2)}],
["Because these",dfield(10)],
["aren't toys.",bigD({hat:0,c:'#4a5a6c'})],
["They're everybody who left.",dfield(20,{gl:.5,bg:()=>BG.neon()}),{shake:12}],
...years(you,{bg:'room',years:t=>{BG.night(t);for(let i=0;i<5;i++)D(150+i*195,1400+(i%2)*120,.75,i)},only:bigD({hat:'scarf',gl:.35}),begin:dfield(20,{gl:.6,bg:t=>BG.night(t)})}),
["You're forty,",face(you,{bg:'nightroom'})],
["and your daughter",two(you,child,{bg:'room'})],
["wants to see your village.",t=>{valley(t);at(540,1500,1.3,0,()=>TH.car())}],
["People are waiting for the bus.",t=>stop(t)],
["People are fishing.",fisher],
["She waves at them.",t=>{valley(t);const k=Math.sin(t*9)*.3;person(540,1640,820,{...child,mouth:'smile',pose:{armR:[2.6+k,2.9+k],armL:[-.2,-.1]}})}],
["Nobody waves back.",(t,d,u)=>stop(t,4,{tilt:0}),{z0:1.05,z1:1.35,cy:1250}],
["She asks you",face(child,{bg:valley,mouth:'talk',look:[.3,-.5]})],
["why they don't blink.",bigD({hat:'cap',hc:'#33404a',c:'#46503a'}),{z0:1,z1:1.3,cy:800}],
["And the creepiest part?",(t,d,u)=>L.creep({f:{...you},gl:N}),{z0:1,z1:1.2,cy:720}],
["In 2012,",number('2012')],
["the last two students left,",t=>{valley(t);hold(sib,child,{bg:valley})(t)}],
["and the school closed.",t=>{BG.dusk(t);at(540,1080,1,0,()=>TH.school({c:'#6b5f4a'}))}],
["But go look inside.",(t,d,u)=>{bg('#6b5f4a','#2e281c');L.window(240,420,600,760,()=>{fill([[200,400],[880,400],[880,1200],[200,1200]],'#1a1d16');glow(540,900,420,N,.3);D(430,1050,.9,3);D(660,1060,.9,1)})}],
["The classroom is full.",klass(8),{z1:1.14}],
["Two of the dolls",klass(2,{teach:0})],
["are dressed like them.",t=>{BG.dark();glow(540,1000,800,N,.35);D(330,1130,1.6,6,{hat:0});D(760,1130,1.6,7,{hat:0})}],
["Fewer than thirty people",number('<30')],
["live there now.",t=>{BG.dusk(t);for(let i=0;i<4;i++)P.house(190+i*240,1380+(i%2)*120,1,'#6b5f4a')}],
["And over three hundred dolls.",dfield(25,{bg:t=>BG.dusk(t),gl:.3}),{z1:1.16}],
...search('Nagoro doll village'),
];
