const K=require('./kit'),L=require('./lib'),{cast,lib}=require('./scenes');
const {at,shape,line,pl,sm,box,fill,dot,bg,glow,ell,tube,rnd,mix,mc,cl,out,person,close,armTo,W,H,INK,TAU}=K,N=L.N;
const C=cast({ward:0,girl:0,son:0,kid:{hair:'mess',c:{f:'#6b5a3a',col:'#b9b8a4'}},mom:{hair:'scarf',sc:'#d0ccb4',pat:'#b9b59a',c:{f:'#4f3f4a',apron:'#c9c5ac'}},dad:{hair:'crop',c:{f:'#46402f',col:'#b9b8a4'}},you:{hair:'wave',c:{f:'#3f3a34',col:'#b9b8a4'}},child:{hair:'braids',c:{f:'#5a4a5c',col:'#b9b8a4'}},boss:{hair:'bob',hc:'#3a2f26',must:0,c:{f:'#1f1f1d',col:'#d8d4c0'}},sib:{c:{f:'#5b4a34',col:'#b9b8a4'}},young:{c:{f:'#5b4a34'}},gran:{sc:'#8a8468'}}),{face,asks,two,group,stand,back,hold,walk,eye,sleep,thing,place,many,number,calendar,search,years,use,TH,BG,P}=lib(C),{kid,mom,dad,young,you,child,sib,boss,gran}=C;
const tailor={...dad,hair:'short',hc:'#5b3a24',c:{f:'#5a6a5c',col:'#b9b8a4'}},widow={...mom,c:{f:'#33363a',apron:'#8a8a7c'}};
const cot=(x,y,s,c='#8f8c7c',o={})=>at(x,y,s,0,()=>{box(-190,-230,380,230,{f:c,lw:10,sh:60,shy:0,});for(let i=0;i<12;i++)line([[-180+rnd(i,1)*300,-210+rnd(i,2)*190],[-140+rnd(i,1)*300,-208+rnd(i,2)*190]],4,'rgba(20,20,14,.5)');shape(pl(-230,-220,-170,-390,170,-390,230,-220),{f:'#6b5a34',lw:11,sh:60});box(100,-460,60,110,{f:'#6b6a5c',lw:9});box(-36,-140,72,140,{f:'#3a2a1c',lw:9});for(const q of [-140,80])box(q,-150,62,62,{f:o.lit?'#e0cf7a':'#1f2422',lw:8});if(o.x){line([[-30,-120],[30,-30]],14,'#8a1f1a');line([[30,-120],[-30,-30]],14,'#8a1f1a')}});
const eyam=(o={})=>(t)=>{(o.bg||BG.day)(t);at(820,1060,.52,0,()=>TH.church({lit:o.lit}));for(let i=0;i<5;i++)cot(150+i*210,1330+(i%2)*190,.72,i%2?'#8f8c7c':'#7d7a68',{lit:o.lit&&i%2,x:o.x&&i<o.x})};
const parcel=(t,u)=>{box(-300,-190,600,400,{f:'#a08a5c',lw:14,sh:90});line([[0,-190],[0,210]],14,'#4b3b29');line([[-300,10],[300,10]],14,'#4b3b29');shape(sm(0,10,-90,-60,-70,-90,0,0,70,-90,90,-60),{lw:10})};
const cloth=(n=0)=>(t,d,u)=>{L.room('#5d5240','#2e2418');line(sm(60,470,540,540,1020,460),12,'#4b3b29');['#6b3530','#8a7a52','#3f4f5a'].forEach((c,i)=>{const k=Math.sin(t*3+i)*10;shape(pl(130+i*290,510,370+i*290,520,380+i*290+k,1080,120+i*290+k,1070),{f:c,lw:12,sh:50});for(let j=0;j<4;j++)line([[170+i*290+j*50,540],[168+i*290+j*50+k,1050]],4,'rgba(10,10,8,.4)')});glow(540,1560,620,'#e8a04a',.5+.08*Math.sin(t*11));for(let i=0;i<5;i++)shape(sm(390+i*70,1680,370+i*70,1540,410+i*70+Math.sin(t*9+i)*16,1390+(i%2)*60,450+i*70,1540,440+i*70,1680),{f:i%2?'#d8862e':'#e8b84a',lw:9});box(300,1670,480,60,{f:'#3a2a1c',lw:12});for(let i=0;i<n;i++){const q=(t*1.1+rnd(i,1))%1;dot(200+rnd(i,2)*680+q*60,1040-Math.sin(q*3.14)*(160+rnd(i,3)*240),11,INK)}};
const flea=(gl)=>(t,u)=>{if(gl)glow(0,0,470,N,.45);const j=Math.sin(t*12)*12;for(let i=0;i<3;i++){line([[-80+i*100,90],[-130+i*100,190+j],[-90+i*100,290]],20,'#7a4a2c');}line([[170,60],[290,-60+j],[330,250]],28,'#7a4a2c');shape(sm(-270,10,-190,-120,20,-180,210,-110,280,40,200,140,0,150,-190,110),{f:'#5b3a24',lw:14,sh:90,in:()=>{for(let i=0;i<5;i++)line(sm(-110+i*80,-190,-80+i*80,0,-110+i*80,170),8)}});shape(ell(-270,30,70,62,14),{f:'#4b2f1c',lw:12});dot(-290,14,13,gl?N:'#d8d2b4');line([[-310,80],[-340,160]],12)};
const sick=(w,o={})=>(t,d,u)=>{sleep(w,{open:o.open??.35,c:'#6b5a44',f:{mouth:'o',veins:1,skin:'#8a8a78'}})(t,d,u);for(let i=0;i<5;i++)shape(ell([395,690,430,650,560][i],[760,800,900,930,640][i],22+rnd(i)*12,19+rnd(i)*9,10),{f:'#1f1a1c',lw:6})};
const stone=(o={})=>(t,d,u)=>{(o.bg||BG.day)(t);if(o.gl)glow(540,1150,640,N,o.gl);shape(sm(170,1420,200,1120,360,1010,700,990,890,1100,920,1420,760,1480,320,1490),{f:'#8a8a7c',lw:14,sh:120});for(let i=0;i<6;i++){const x=340+(i%3)*200,y=1140+Math.floor(i/3)*150;shape(ell(x,y,62,32,14),{f:'#1b1b17',lw:9});if(o.coin){fill(ell(x,y+4,50,22,12),'#7a6a3c');shape(ell(x,y,26,14,10),{f:'#c9b26a',lw:5})}}if(o.bread)for(let i=0;i<2;i++)at(390+i*300,980,.55,0,()=>TH.bread());if(o.w)armTo(700,930+Math.sin(t*3)*14,1.6,-.5+3.14*0,'pinch',{skin:o.w.skin,sleeve:o.w.c.f})};
const graves=(n,o={})=>(t,d,u)=>{(o.bg||BG.dusk)(t);const m=o.grow?Math.ceil(n*cl(u*1.3)):n;for(let i=0;i<m;i++){const c=Math.ceil(n/(n>8?4:2)),r=Math.floor(i/c);at((i%c+.5)*W/c+(r%2)*30-15,1150+r*(n>8?190:290),n>8?.36:.5,(rnd(i)-.5)*.16,()=>TH.grave())}if(o.gl)glow(540,1300,760,N,o.gl);if(o.wall)for(let i=0;i<10;i++)box(-20+i*112,1700+(i%2)*6,108,80,{f:'#7d7a68',lw:9})};
const drag=(t,d,u)=>{BG.field(t);const x=mix(560,400,u),k=Math.sin(t*6);person(x,1560,900,{...widow,side:1,pose:{legL:[k*.3,k*.3-.1],legR:[-k*.3,-k*.3-.1],armL:[.9,1],armR:[1,1.1],dir:-1}});tube([[x+130,1320],[x+250,1480],[x+560,1560]],[30,110,150],{f:'#c9c5ac',lw:12,sh:50});for(let i=0;i<3;i++)line([[x+300+i*90,1450+i*14],[x+300+i*90,1590+i*10]],7,'#8a846c')};
const line7=(t,d,u)=>{BG.dusk(t);for(let i=0;i<7;i++)if(i<u*9){const big=i===0;at(140+i*135,1480,big?.62:.42,0,()=>{shape(sm(-130,0,-110,-330,-40,-460,40,-460,110,-330,130,0),{f:'#c9c5ac',lw:15,sh:60});for(let q=0;q<3;q++)line([[-110,-90-q*110],[110,-80-q*110]],11,'#8a846c')})}};
exports.cast=C;exports.props={cot,eyam,parcel,cloth,flea,stone,graves,drag};
exports.meta={country:'ENGLAND',city:'Eyam',geo:'United Kingdom',z:2.1,lon:-1.67,lat:53.28,music:'piano',say:{'Eyam.':'Eem.','In 1665,':'In sixteen sixty-five,','Eyam plague village.':'Eem plague village.'}};
exports.shots=[
["You're eight,",face(kid,{bg:'room'})],
["and your mom asks you",asks(mom,kid)],
["to carry a box",thing(parcel,{bg:'wood',s:1.25})],
["to the tailor.",face(tailor,{bg:'room2',mouth:'smile'})],
["It's cloth from London.",thing((t,u)=>{for(let i=0;i<4;i++)box(-280,-180+i*100,560,92,{f:['#6b3530','#8a7a52','#3f4f5a','#5a6a4c'][i],lw:12,sh:40})},{bg:'table',s:1.3})],
["It's a little damp.",face(tailor,{bg:'room2',look:[.2,.9],brow:.5})],
["So, the story goes,",thing('paper',{bg:'table',s:1.2,text:'1665'})],
["he hangs it by the fire.",cloth(0)],
["And something wakes up.",cloth(16),{z1:1.16}],
["Fleas.",thing(flea(0),{bg:'dark',s:1.2}),{shake:14}],
["A week later,",use('moynaq',28)],
["the tailor's helper is dead.",sick({...sib,hair:'short'},{open:0})],
["Then his neighbors.",(t,d,u)=>{eyam({bg:BG.dusk,x:Math.ceil(u*3)})(t)}],
["Then the boy next door.",sick({...kid,hair:'short'})],
["People start to pack.",thing((t,u)=>{shape(sm(-120,-150,-90,-240,90,-240,120,-150),{lw:20});box(-280,-150,560,370,{f:'#6b4a30',lw:14,sh:70});for(const x of [-170,140])box(x,-150,40,370,{f:'#46301f',lw:8})},{bg:'room',s:1.2})],
["Then the priest",face(boss,{bg:'day'})],
["asks for something terrible.",face(boss,{bg:'dark',mouth:'talk',open:.7})],
["Nobody leaves.",t=>{eyam()(t);for(let i=0;i<9;i++)box(20+i*126,1640,90,40,{f:'#7d7a68',lw:8});box(-20,1676,1120,120,{f:'#7d7a68',lw:11})}],
["Because if you run,",walk(kid,{bg:'dusk',run:1})],
["it runs with you.",(t,d,u)=>{walk(kid,{bg:'neon',run:1})(t,d,u);for(let i=0;i<14;i++){const q=(t*1.6+rnd(i,1))%1;dot(mix(360,680,u)-80-rnd(i,2)*330,1560-Math.sin(q*3.14)*(120+rnd(i,3)*260),12,N)}}],
["So you stay.",(t)=>{eyam({bg:BG.night,lit:1})(t);person(540,1800,560,{...kid,back:1})}],
["You leave coins in vinegar",stone({coin:1,w:mom})],
["on a stone outside the village.",stone({coin:1}),{z1:1.12}],
["Strangers leave bread.",stone({bread:1})],
["They never come close.",t=>{BG.field(t);for(let i=0;i<3;i++)person(330+i*210,1180,260,{...[dad,mom,sib][i],back:1})}],
["Up the hill,",t=>{BG.dusk(t);cot(540,1150,1.3,'#7d7a68')}],
["a mother digs.",(t,d,u)=>{BG.ground();at(600,820+Math.sin(t*6)*60,1.25,.12,()=>TH.shovel());armTo(640,560+Math.sin(t*6)*60,1.5,2.7,'grip',{skin:widow.skin,sleeve:widow.c.f});for(let i=0;i<18;i++)dot(300+rnd(i,1)*520,1300+((rnd(i,2)+t)%1)*200,10+rnd(i,3)*18,'#5b4d30')}],
["She buries her husband.",drag],
["Then her children.",line7],
["All six of them.",graves(7,{})],
["In eight days.",number('8 days')],
["Because this",t=>eyam({bg:BG.dusk,x:5})(t)],
["isn't a village anymore.",face(kid,{bg:'dark',wide:1,veins:1})],
["It's a trap.",t=>{eyam({bg:BG.neon})(t);for(let i=0;i<7;i++)box(40+i*160,-40,40,2000,{f:'#14170f',lw:10})},{shake:16}],
["And you locked it yourselves.",group([dad,kid,boss,mom],{bg:'dark',f:{wide:.6}}),{z1:1.14}],
["Then, after fourteen months,",t=>{BG.snow(t);at(540,1060,1,0,()=>TH.church())}],
["it stops.",t=>{eyam({bg:BG.snow})(t)}],
...years(you,{bg:'room',years:eyam({bg:BG.night}),only:cloth(8),begin:thing(flea(1),{bg:'neon',s:1.2})}),
["You're forty,",face(you,{bg:'nightroom'})],
["and your daughter",two(you,child,{bg:'room'})],
["carries in a box.",thing(parcel,{bg:'wood',s:1.25,hand:child})],
["It's cloth from London.",face(child,{bg:'room',mouth:'smile'})],
["You don't open it.",face(you,{bg:'room',wide:1,veins:1,look:[0,.8]})],
["You burn it.",(t,d,u)=>{BG.dark();glow(540,1100,900,'#e8a04a',.6);at(540,1180,1.15,0,()=>parcel(t,u));for(let i=0;i<9;i++)shape(sm(170+i*85,1480,150+i*85,1180,200+i*85+Math.sin(t*9+i)*26,820+(i%3)*110,250+i*85,1180,240+i*85,1480),{f:i%2?'#d8862e':'#e8b84a',lw:10})},{shake:8}],
["And the creepiest part?",(t,d,u)=>L.creep({f:{...you},gl:N}),{z0:1,z1:1.2,cy:720}],
["Around 260 people died.",graves(24,{grow:1})],
["And that mother",face(widow,{bg:'dusk',open:.7,mouth:'sad'})],
["never got sick.",face(widow,{bg:'dark',gl:.35,wide:.7})],
["Her family's graves",graves(7,{bg:BG.day,wall:1})],
["are still up on that hill.",graves(7,{bg:BG.field,wall:1}),{z1:1.15}],
["And the stone",stone({})],
["still has the holes for the coins.",stone({bg:BG.night,gl:.4}),{z0:1,z1:1.3,cy:1200}],
...search('Eyam plague village'),
];
