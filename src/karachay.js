const K=require('./kit'),L=require('./lib'),{cast,lib}=require('./scenes');
const {at,shape,line,pl,sm,box,fill,dot,bg,glow,ell,tube,rnd,mix,mc,cl,out,person,close,armTo,W,H,INK,TAU}=K,N=L.N;
const C=cast({ward:1,son:1,kid:{hair:'short',c:{f:'#46503a'}},mom:{hair:'scarf',sc:'#7a3a32',pat:'#c9b98a',c:{f:'#4a4a5c',k:'floral',c2:'#a9a58c'}},dad:{c:{f:'#3a4a56',col:1,btn:1}},you:{must:1,c:{f:'#4a3f34',col:1,btn:1}},boss:{hair:'cap',sc:'#46502f',c:{f:'#46502f',col:1,btn:1}}}),{face,asks,two,group,stand,back,hold,walk,eye,thing,place,town,many,number,calendar,search,years,use,TH,BG,P}=lib(C),{kid,mom,dad,young,you,child,sib,boss,gran}=C;
const mapp=(o={})=>(t,d,u)=>{bg('#5b4a30','#2a2114');shape(pl(90,260,990,230,1000,1660,80,1680),{f:'#cbc29c',lw:13,sh:60,shy:0});const g=K.g;for(let i=0;i<5;i++)line(sm(110,420+i*260,380,360+i*270+rnd(i)*90,700,460+i*250,980,390+i*260),7,'#8a8468');tube([[300,240],[420,640],[360,1060],[560,1660]],[26,30,34,40],{f:'#6f98a4',lw:7});for(let i=0;i<9;i++){const x=180+rnd(i,1)*720,y=380+rnd(i,2)*1150;if(Math.hypot(x-640,y-960)>230){dot(x,y,14,INK);line([[x+24,y],[x+110+rnd(i,3)*40,y]],8,'#4b4532')}}const e=o.find?0:1;if(e){for(let i=0;i<9;i++)line([[480+i*36,860],[500+i*36,1060]],7,'rgba(120,40,30,.0)')}armTo(700,1130+Math.sin(t*3)*16,1.5,-.35,'pinch',{skin:kid.skin,sleeve:kid.c.f})};
const wire=(f)=>(t,d,u)=>{f(t,d,u);for(let i=0;i<5;i++)box(60+i*235,820,26,900,{f:'#4b3b29',lw:9});for(let r=0;r<6;r++){const y=880+r*140;line([[-20,y],[1100,y+8]],7,'#2a2a24');for(let i=0;i<12;i++){const x=40+i*92+(r%2)*40;line([[x-14,y-16],[x+14,y+20]],6,'#2a2a24');line([[x+14,y-16],[x-14,y+20]],6,'#2a2a24')}}};
const plant=(t,o={})=>{(o.bg||BG.dusk)(t);for(const [x,s] of [[250,.8],[820,.95]])P.fac(x,1180,s,{t,c:'#5d6250',sign:0,lit:o.lit})};
const LK=(r,o={})=>(t,d,u)=>{const q=typeof r==='function'?r(u):r;bg(o.s1||'#4a5440','#2a2f20');for(let i=0;i<30;i++)L.tree(rnd(i,1)*W,rnd(i,2)<.5?60+rnd(i,3)*330:1560+rnd(i,3)*330,.42);shape(sm(100,960,240,560,600,470,930,640,1000,980,840,1330,480,1420,190,1280),{f:'#8a7a58',lw:12,in:()=>{for(let i=0;i<22;i++)line(sm(120+rnd(i,1)*820,520+rnd(i,2)*860,160+rnd(i,1)*820,540+rnd(i,2)*860,150+rnd(i,1)*820,580+rnd(i,2)*860),5,'rgba(20,18,12,.55)')}});if(o.gl)glow(550,950,720,N,o.gl);if(q>.03)at(550,950,q,0,()=>{shape(sm(-430,10,-300,-380,50,-460,370,-300,430,30,280,360,-70,440,-350,320),{f:o.c||'#3f5f5a',lw:12/q,in:()=>{for(let i=0;i<14;i++)line(sm(-360+rnd(i,1)*640,-360+rnd(i,2)*720,-320+rnd(i,1)*640,-372+rnd(i,2)*720,-270+rnd(i,1)*640,-360+rnd(i,2)*720),5,'rgba(210,235,200,.4)')}})});if(o.f)o.f(t,u)};
const pipe=(t,d,u)=>{bg('#4a5440','#22271b');L.water(1250,'#4f6f5a','#1a2a20',t);glow(700,1290,620,N,.6);box(-60,620,620,240,{f:'#6b7472',lw:14,sh:90,shx:0});shape(ell(560,740,60,122,18),{f:'#14170f',lw:12});shape(sm(560,660,700,690,800,900,830,1290,640,1290,640,960,560,830),{f:'#6fae4a',lw:11});for(let i=0;i<14;i++){const q=(t*1.2+rnd(i,1))%1;dot(560+rnd(i,2)*360,1290-Math.sin(q*3.14)*150,9+rnd(i,3)*10,N)}};
const dust=(f,n=30,gl=0)=>(t,d,u)=>{f(t,d,u);P.storm(t,'rgba(196,182,128,.5)',n);if(gl)for(let i=0;i<60;i++){const x=((rnd(i,1)*1400+t*(300+rnd(i,3)*400))%1400)-150;dot(x,rnd(i,2)*H,4+rnd(i,3)*7,N)}};
const laundry=(t)=>{BG.day(t);line(sm(-20,640,540,720,1100,630),10);['#d8d2b4','#7a3a32','#cfcab0','#4a5a6c'].forEach((c,i)=>{const k=Math.sin(t*6+i)*40;shape(pl(70+i*255,690+(i%3?20:0),270+i*255,700,290+i*255+k,1080,80+i*255+k,1070),{f:c,lw:11,sh:40})})};
const truck=(x,y,s=1)=>at(x,y,s,0,()=>{box(-330,-130,480,60,{f:'#46503a',lw:11});for(let i=0;i<3;i++)box(-315+i*152,-280,142,150,{f:'#a9a898',lw:10,sh:30});shape(pl(170,-290,310,-290,390,-170,400,-70,170,-70),{f:'#46503a',lw:12,sh:40});box(220,-260,80,80,{f:'#a9b8a8',lw:7});for(const w of [-230,-80,290])shape(ell(w,-40,70,70,14),{f:'#1b1a16',lw:11})});
const blocks=(t,d,u)=>{LK(.75,{gl:.35})(t,d,u);for(let i=0;i<9;i++){const q=cl(u*2.2-i*.14);if(q>0)at(300+(i%3)*240+rnd(i)*40,mix(-200,760+Math.floor(i/3)*190,q*q),.9,rnd(i)*.5*q,()=>{box(-80,-80,160,160,{f:'#a9a898',lw:10,sh:40});box(-36,-36,72,72,{f:'#3a3a32',lw:8})})}};
const geiger=(t,u)=>{box(-280,-170,560,400,{f:'#5d6250',lw:14,sh:80});shape(pl(-210,-120,210,-120,210,80,-210,80),{f:'#d8d2b4',lw:10});for(let i=0;i<9;i++){const a=-2.5+i*.23;line([[Math.cos(a)*150,60+Math.sin(a)*150],[Math.cos(a)*175,60+Math.sin(a)*165]],7)}const a=-2.5+1.85*out(u*1.6)+Math.sin(t*40)*.03;line([[0,70],[Math.cos(a)*160,70+Math.sin(a)*160]],11,'#8a1f1a');for(const x of [-150,0,150])dot(x,155,30,'#23201b')};
const filled=(o={})=>(t,d,u)=>{(o.b||BG.day)(t);shape(sm(-60,1180,240,1090,540,1070,860,1090,1140,1180,1140,2000,-60,2000),{f:'#8a8a7c',lw:12,in:()=>{for(let i=0;i<90;i++)at(rnd(i,1)*W,1120+rnd(i,2)*800,.3+rnd(i,3)*.4,rnd(i)*3,()=>shape(pl(-60,-20,-10,-60,60,-30,50,40,-40,50),{f:mc('#9a9a8c','#6b6b60',rnd(i,4)),lw:10}))}});if(o.gl)glow(540,1600,800,N,o.gl)};
exports.cast=C;exports.props={wire,plant,LK,pipe,dust,laundry,truck,blocks,geiger,filled};
exports.meta={country:'RUSSIA',city:'Lake Karachay',geo:'Russia',lon:60.8,lat:55.68,music:'cello',say:{'Lake Karachay.':'Lake Kah-rah-chai.','In 1990,':'In nineteen ninety,'}};
exports.shots=[
["You're eight,",face(kid,{bg:'room'})],
["and your mom asks you",asks(mom,kid)],
["to keep a secret.",(t,d,u)=>{BG.room();close(540,700,2.6,{...mom,brow:.5,look:[0,.2]});armTo(600,1060,1.7,-.25,'pinch',{skin:mom.skin,sleeve:mom.c.f})}],
["Never say where you live.",face(kid,{bg:'dark',wide:.8,look:[.6,0]})],
["Your city",t=>{P.street(t);L.ground(1250,'#5b574a',{c2:'#2a281f'})}],
["isn't on any map.",mapp()],
["It has a number.",number('40')],
["It has a fence.",wire(t=>BG.field(t))],
["Dad works at the plant.",t=>{plant(t);person(540,1660,620,{...dad,back:1})}],
["You ask him",two(dad,kid,{bg:'room',b:{mouth:'talk'}})],
["what he makes.",thing((t,u)=>{box(-260,-200,520,420,{f:'#6b7472',lw:14,sh:90});box(-40,-20,80,90,{f:'#2a2f2c',lw:9});dot(0,10,14,'#d8c47a')},{bg:'table',s:1.2})],
["He turns up the radio.",thing('radio',{bg:'wood',s:1.35,hand:dad})],
["Behind the plant,",t=>plant(t,{bg:BG.night,lit:1})],
["there's a small lake.",LK(1)],
["Nobody swims in it.",place('lake',{who:kid})],
["Nobody even looks at it.",group([mom,kid,dad],{bg:'day',f:{look:[-1,0]}})],
["There's just a pipe",pipe,{cx:300}],
["that never stops.",(t,d,u)=>pipe(t+3,d,u),{z0:1.1,z1:1.3}],
["When you turn twenty-four,",face(young,{bg:'day'})],
["it doesn't rain.",place('desert',{who:{...young}})],
["The lake gets smaller.",LK(u=>mix(1,.45,u))],
["The mud turns to dust.",LK(.4,{s1:'#6b6a44'})],
["Then the wind comes.",dust(LK(.4,{s1:'#6b6a44'}),34),{shake:8}],
["Dust on the roofs.",dust(town({bg:'day'}),22)],
["Dust on the laundry.",dust(laundry,22)],
["Dust on your tongue.",dust((t,d,u)=>{BG.desert(t);close(540,700,2.6,{...young,mouth:'o',wide:.7})},14)],
["Because this",dust(face(young,{bg:'dark',wide:1,veins:1}),12)],
["isn't a lake anymore.",LK(.4,{c:'#3f8a30',gl:.5})],
["It's a dump.",LK(.55,{c:'#4fae3a',gl:.9,f:t=>{for(let i=0;i<6;i++)P.barrel(330+(i%3)*210,780+Math.floor(i/3)*300,.9,rnd(i)*2-1)}}),{shake:16}],
["For a factory",t=>plant(t,{bg:BG.neon,lit:1})],
["that makes atomic bombs.",(t,d,u)=>{BG.dark();glow(540,820,900,N,.55*out(u*2));const e=out(u*1.7);L.alpha?.(1,()=>{});tube([[540,1560],[540,900]],[190*e,130*e],{f:'#6fae4a',lw:12});shape(sm(140,760,200,520,420,400,660,400,880,520,940,760,760,900,320,900),{f:'#5b9a3a',lw:14,sh:90});shape(ell(540,1560,420*e,80*e,18),{f:'#4b7a30',lw:11})},{shake:20}],
["It falls on",dust(face(mom,{bg:'day',mouth:'o'}),16,1)],
["half a million people.",many((t,u,i)=>close(0,0,1.15,{...[kid,mom,dad,sib,gran,boss][i%6],h:260}),16,{bg:'dusk',s:.62})],
["Nobody tells them.",face(boss,{bg:'room2',mouth:'flat',look:[.8,0],brow:-.4})],
...years(you,{bg:'room',years:t=>{BG.snow(t);for(const [x,s] of [[250,.8],[820,.95]])P.fac(x,1180,s,{t,c:'#5d6250',sign:0})},only:LK(.4,{c:'#3f8a30',gl:.5}),begin:dust(LK(.4,{c:'#4fae3a',gl:.9}),24,1)}),
["You're forty,",face(you,{bg:'nightroom'})],
["and your son",two(you,child,{bg:'room'})],
["counts the trucks.",(t,d,u)=>{BG.dusk(t);for(let i=0;i<3;i++)truck(mix(-200,500,u)+i*560-300,1250+i*190,.72);person(220,1830,480,{...child,back:1})}],
["They're full of concrete.",(t,d,u)=>{BG.day(t);truck(540+Math.sin(t*12)*3,1330,1.25)}],
["He asks you",face(child,{bg:'room',mouth:'talk',look:[.3,-.5]})],
["where it all goes.",blocks,{shake:8}],
["You turn up the radio.",thing('radio',{bg:'wood',s:1.35,hand:you})],
["And the creepiest part?",(t,d,u)=>L.creep({f:{...you},gl:N}),{z0:1,z1:1.2,cy:720}],
["In 1990,",number('1990')],
["next to that pipe,",pipe],
["one hour",(t,d,u)=>{BG.dark();at(540,840,1.4,0,()=>TH.clock({h:3,m:u*60}))}],
["was enough to kill you.",thing('skull',{bg:'neon',s:1.5,gl:.5}),{shake:10}],
["Now the lake is gone.",filled()],
["It's buried under rock.",filled({gl:.5})],
["But the city is still there.",t=>{P.street(t);L.ground(1250,'#5b574a',{c2:'#2a281f'});person(540,1700,520,{...child,back:1})}],
["And so is the fence.",wire(t=>BG.night(t)),{z1:1.15}],
...search('Lake Karachay'),
];
