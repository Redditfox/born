const K=require('./kit'),L=require('./lib'),{cast,lib}=require('./scenes');
const {at,shape,line,pl,sm,box,fill,dot,bg,glow,ell,tube,rnd,mix,cl,mc,out,person,close,armTo,R,W,H,INK,TAU}=K,N=L.N;
const C=cast({ward:0,son:1,kid:{hair:'bob',c:{f:'#7a6a44'}},child:{hair:'bob',c:{f:'#46543f'}},young:{c:{f:'#5a4a34'}},mom:{hair:'scarf',sc:'#b9b18a',pat:'#8a8468',c:{f:'#4a4a5c',apron:'#a9a58c'}},dad:{hair:'crop',c:{f:'#5a4a34'}},you:{hair:'short',beard:0,c:{f:'#4b3f34'}},boss:{hair:'skull',sc:'#1c1b18',must:0,c:{f:'#23221f',col:'#b9b8a4'}},sib:{c:{f:'#6b3530'}}});
const {face,asks,two,group,stand,back,hold,walk,thing,place,many,number,search,years,use,TH,BG}=lib(C),{kid,mom,dad,you,child,sib,boss,gran}=C;
const lady={age:'adult',hair:'wave',hc:'#4a3426',c:{f:'#7a2f2a'}};
const old=(t,o={})=>{o.night?(bg('#141d24','#28342f'),L.stars(60,600),L.moon(850,240,64)):(bg(o.s1||'#7f8a72',o.s2||'#c3b98c'),o.sun!==0&&L.sun(840,250,74,t),L.cloud(260,260,.8,'#c4c8b2'));
  for(let i=0;i<4;i++){const x=-60+i*310,y=560+(i%2)*110;shape(pl(x-26,y,x+145,y-250,x+316,y),{f:'#5b3a2e',lw:10,sh:50});box(x,y,290,760,{f:'#a59c7e',lw:10,sh:60,shy:0});for(const q of [0,1,2]){line([[x,y+20+q*230],[x+290,y+20+q*230]],15,'#3f2f22');line([[x+(q%2?20:270),y+30+q*230],[x+(q%2?270:20),y+240+q*230]],12,'#3f2f22')}for(const q of [0,1])for(const k of [0,1])box(x+45+k*130,y+70+q*230,72,100,{f:o.night||rnd(i,q+k)>.6?'#d6cc96':'#1f2422',lw:8})}
  L.ground(1290,'#6b6349',{c2:'#2a261b'})};
const dance=(x,y,h,w,t,p=0,o={})=>{const k=Math.sin(t*8+p),q=Math.cos(t*8+p);person(x+q*h*.03,y-Math.abs(k)*h*.06,h,{mouth:'o',wide:.9,...w,tilt:k*.2,...o,pose:{armL:[-2+k*.7,-2.6+k*.6],armR:[2+k*.7,2.6+k*.6],legL:[-.12-Math.max(0,k)*.75,.12+Math.max(0,k)*.4],legR:[.12+Math.max(0,-k)*.75,-.12-Math.max(0,-k)*.4]}})};
const CR=[lady,dad,mom,sib,{...gran},{...dad,c:{f:'#46543f'},hc:'#4a3426'},{...lady,hair:'bun',c:{f:'#3f4f5a'}},boss];
const crowd=(n,o={})=>(t,d,u)=>{(o.bg||old)(t);const c=o.c||4;for(let i=0;i<n;i++){const r=Math.floor(i/c);dance(130+(i%c)*(820/(c-1))+(r%2)*60,(o.y||1420)+r*(o.dy||170),o.h||520,{...CR[(i*3+r)%8],long:i%8===0||i%8===2?-150:undefined},t,i*1.7)}if(o.gl)glow(540,1300,900,N,o.gl)};
const shoe=(x,y,s,r,c,o={})=>at(x,y,s,r,()=>{shape(sm(-90,-170,60,-170,80,-30,190,40,230,110,200,140,-90,140,-110,20),{f:c,lw:12,sh:60});fill(ell(-15,-165,74,22,14),'#120d0c')});
const feet=(c,blood)=>(t,d,u)=>{bg('#5b533c','#221e14');for(let i=0;i<20;i++)box(-40+(i%5)*240,900+Math.floor(i/5)*230,225,215,{f:mc('#6b6349','#4b4532',rnd(i)),lw:8,sh:20});for(const s of [-1,1]){const k=Math.max(0,Math.sin(t*9)*s)*130,x=540+s*190;tube([[x,-60],[x,780-k]],[120,86],{f:K.SK.mid,lw:11,sh:36,c1:0});if(blood)for(let i=0;i<6;i++)line([[x-50+i*20,1010-k],[x-54+i*20,1060-k+rnd(i)*60]],12,'#8a1f1a');shoe(x,940-k,.9,s*.04,c||K.SK.mid)}if(blood)for(let i=0;i<9;i++)fill(ell(200+rnd(i,1)*700,1180+rnd(i,2)*460,30+rnd(i,3)*50,14+rnd(i,3)*18,10),'#6b1a16')};
const tap=(w,floor)=>(t,d,u)=>{BG.room();const f=out(Math.max(0,Math.sin(t*9)))*.34;tube([[660,-160],[590,800],[470,1290]],[230,180,120],{f:w.c.f==='#4a4a5c'?'#4a4a5c':'#3d3a33',lw:13,sh:50,c1:0});at(400,1480,1,0,()=>at(0,0,1.65,-f,()=>shoe(0,-70,1,0,'#4b3524')));glow(620,1560,430,N,.25+.35*u);for(let i=0;i<3;i++)line(sm(760+i*46,1330-i*30,830+i*46,1430,790+i*46,1540),9,N)};
const stage=(band)=>(t,d,u)=>{old(t,{sun:0});box(60,1250,960,330,{f:'#6b4a30',lw:13,sh:60,shy:0});for(let i=0;i<8;i++)line([[80+i*130,1260],[80+i*130,1570]],7);if(band)for(let i=0;i<3;i++){const k=Math.sin(t*7+i);const x=220+i*320;person(x,1262,620,{...[sib,dad,{...boss,c:{f:'#3f4f5a'}}][i],pose:{armR:[.9+k*.2,-1.9],armL:[-.6,1.9+k*.2]}});at(x+20,1005,.62,-.6,()=>{if(i===1){shape(ell(0,20,120,120,18),{f:'#a9a58c',lw:12});shape(ell(0,20,92,92,18),{f:'#cfcab0',lw:7})}else{shape(ell(0,60,86,110,16),{f:'#8a5a2c',lw:11});box(-15,-190,30,190,{f:'#5b3a22',lw:8});dot(0,50,22,INK)}})}else for(let i=0;i<4;i++)dance(190+i*235,1262,560,CR[i],t,i*1.6)};
const wagon=(t,d,u)=>{BG.day(t);at(mix(420,640,u),1330,1.15,Math.sin(t*9)*.012,()=>{for(let i=0;i<4;i++)at(-250+i*160,-120,1,Math.sin(t*8+i*2)*.12,()=>close(0,-150,.95,{...CR[i],mouth:'o',wide:1,h:250}));box(-370,-190,720,180,{f:'#6b4a30',lw:13,sh:50});for(let i=0;i<4;i++)line([[-350,-150+i*42],[340,-150+i*42]],5);for(const x of [-240,230]){shape(ell(x,60,130,130,20),{f:'#4b3524',lw:14});shape(ell(x,60,92,92,18),{f:'#a49a78',lw:8});for(let i=0;i<4;i++)at(x,60,1,u*5+i/4*Math.PI,()=>line([[-92,0],[92,0]],12,'#4b3524'))}})};
const noMusic=(t,d,u)=>{BG.pale();at(540,820,1.5,0,()=>{for(const s of [-1,1]){shape(ell(s*120-20,130,64,48,14),{f:INK,lw:6});line([[s*120+36,130],[s*120+36,-150]],20)}line([[-90,-150],[156,-150]],36);const e=out(u*2.4);line([[-260,-280],[mix(-260,280,e),mix(-280,280,e)]],42,'#8a1f1a')})};
const bread=(t,u)=>{for(let i=0;i<3;i++)box(-340,-240+i*230,680,24,{f:'#6b5434',lw:9});at(0,-60,.32,0,()=>TH.bread())};
exports.cast=C;exports.props={old,dance,crowd,stage,wagon,feet};
exports.meta={country:'FRANCE',city:'Strasbourg',geo:'France',z:2.1,lon:7.75,lat:48.57,music:'box',say:{"It's July 1518.":"It's July, fifteen eighteen.",'In 1374,':'In thirteen seventy-four,','Dancing plague 1518.':'Dancing plague, fifteen eighteen.','Strasbourg.':'Strahz-boorg.','in Strasbourg.':'in Strahz-boorg.'}};
exports.shots=[
["You're eight,",face(kid,{bg:'room'})],
["and your mom asks you",asks(mom,kid)],
["to buy some bread.",thing('bread',{bg:'table'})],
["It costs too much again.",thing(bread,{bg:'room2',s:1.2})],
["Everybody is hungry.",group([mom,kid,dad],{bg:'room',f:{mouth:'sad',brow:1,open:.8}})],
["It's July 1518.",number('1518')],
["On the way home,",walk(kid,{bg:t=>old(t)})],
["you see a woman",face(lady,{bg:t=>old(t),look:[.3,0],wide:.9})],
["dancing in the street.",(t)=>{old(t);dance(540,1600,1000,{...lady,long:-200},t)}],
["You look for the music.",face(kid,{bg:t=>old(t),look:[.8,-.5]})],
["There isn't any.",(t,d,u)=>{old(t,{sun:0});person(250,1640,560,{...kid,back:1});dance(720,1560,760,{...lady,long:-200},t)}],
["She dances until dark.",(t)=>{old(t,{night:1});dance(540,1600,1000,{...lady,long:-200},t)}],
["She falls.",(t,d,u)=>{old(t,{night:1});const e=out(u*2.4);person(mix(540,130,e),mix(1600,1540,e),860,{...lady,long:-200,rot:e*1.45,open:.1,pose:{armL:[-1,-1.2],armR:[1,1.4]}})},{shake:10}],
["She gets up.",(t,d,u)=>{old(t,{night:1});const e=1-out(u*1.8);person(mix(540,130,e),mix(1600,1540,e),mix(1000,860,e),{...lady,long:-200,rot:e*1.45,wide:1})}],
["Her feet are bleeding.",feet(0,1)],
["The next morning,",use('moynaq',28)],
["she's still dancing.",(t)=>{old(t);dance(540,1650,1100,{...lady,long:-200,veins:1},t)}],
["And now the baker",face(dad,{bg:t=>old(t),mouth:'o',wide:.8})],
["is dancing too.",(t)=>{old(t);dance(310,1600,860,{...lady,long:-200},t);dance(770,1600,900,{...dad},t,2)}],
["In a week, it's dozens.",crowd(8,{h:560,y:1450,dy:260})],
["By August,",use('moynaq',13)],
["maybe four hundred.",crowd(24,{h:380,y:1130,dy:165,c:6}),{z1:1.12}],
["The doctors say",face(boss,{bg:'room2',mouth:'talk'})],
["their blood is too hot.",thing((t,u)=>{shape([[-70,-330,1],[70,-330,1],[70,200],[0,280],[-70,200]],{f:'rgba(210,220,205,.25)',lw:12,in:()=>fill(pl(-90,-120+Math.sin(t*6)*16,90,-120-Math.sin(t*6)*16,90,300,-90,300),'#8a1f1a')});for(let i=0;i<3;i++)line(sm(-60+i*60,-370,-30+i*60+Math.sin(t*4+i)*14,-450,-70+i*60,-540),9,'rgba(230,228,205,.6)')},{bg:'brown',s:1.4,y:950})],
["They need to dance it out.",two(boss,mom,{bg:'room2',a:{mouth:'talk'},b:{brow:1}})],
["So, the story goes,",thing('paper',{bg:'table',s:1.2,text:'1518'})],
["the city builds a stage",stage(0)],
["and hires a band.",stage(1)],
["You hold your mom's hand.",hold(mom,kid,{bg:t=>old(t)})],
["Her foot is tapping.",tap(mom),{z1:1.16}],
["Because this",crowd(8,{h:560,y:1450,dy:260,bg:t=>old(t,{night:1})})],
["isn't a party.",face(lady,{bg:'dark',mouth:'scream',wide:1,veins:1,tilt:.1}),{shake:8}],
["They can't stop.",crowd(12,{h:470,y:1250,dy:230,gl:.6,bg:t=>BG.neon()}),{shake:18}],
["So the city bans music.",noMusic],
["They load the dancers",(t)=>{old(t,{sun:0});dance(300,1560,760,CR[1],t);dance(780,1560,760,{...CR[0],long:-150},t,2)}],
["onto wagons,",wagon],
["to a shrine in the hills.",place('dusk',{th:'church',s:.8,y:930,who:kid})],
["The priests give them",face({...gran,hair:'bald',must:0,c:{f:'#3a332a',col:'#b9b8a4'}},{bg:'dark',look:[0,.7],open:.6})],
["red shoes.",feet('#a12c22',0)],
["And slowly,",(t,d,u)=>{old(t,{night:1});dance(540,1600,1000,{...lady,long:-200,open:.4},t*mix(1,.4,u))}],
["it stops.",(t)=>{old(t,{night:1});person(540,1600,1000,{...lady,long:-200,open:.5,mouth:'sad'})}],
...years(you,{bg:'room',years:(t)=>old(t,{night:1}),only:tap({c:{f:'#3d3a33'}}),begin:crowd(12,{h:470,y:1250,dy:230,gl:.6,bg:t=>BG.neon()})}),
["You're forty,",face(you,{bg:'nightroom'})],
["and your son",two(you,child,{bg:'room'})],
["asks you for a song.",face(child,{bg:'room',mouth:'talk',look:[.2,-.4]})],
["You don't sing",face(you,{bg:'room',brow:-.4,mouth:'sad'})],
["in this house.",place('night',{th:(t,u)=>{shape(pl(-330,-100,0,-420,330,-100),{f:'#5b3a2e',lw:12});box(-290,-110,580,520,{f:'#a59c7e',lw:12,sh:70});box(-60,150,120,260,{f:'#2a2018',lw:9});box(110,40,110,120,{f:'#d6cc96',lw:9})},y:900})],
["Then you look",face(you,{bg:'room',look:[0,1],wide:1,veins:1})],
["under the table.",(t)=>{BG.room();shape(pl(-60,420,1140,420,1140,560,-60,560),{f:'#5b4630',lw:13});for(const x of [120,900])box(x,560,80,1000,{f:'#4b3b29',lw:11});fill(pl(200,560,900,560,900,1560,200,1560),'rgba(8,8,6,.35)');const k=out(Math.max(0,Math.sin(t*9)))*.3;for(const s of [0,1]){tube([[440+s*200,560],[440+s*200,1250]],[110,84],{f:'#3d3a33',lw:11});at(430+s*200,1470,.9,s?-k:0,()=>shoe(0,-110,1,0,'#4b3524'))}}],
["His foot is tapping.",tap({c:{f:'#3d3a33'}}),{z1:1.18}],
["And the creepiest part?",(t,d,u)=>L.creep({f:{...you},gl:N}),{z0:1,z1:1.2,cy:720}],
["It wasn't the first time.",crowd(8,{h:560,y:1450,dy:260,gl:.35,bg:t=>old(t,{night:1})})],
["In 1374,",number('1374')],
["it spread along the Rhine.",(t,d,u)=>{bg('#5b5a3c','#33331f');const p=[[760,-40],[700,300],[800,620],[600,900],[520,1250],[330,1500],[200,1980]];tube(p,[70,72,74,76,78,80,82],{f:'#4f8596',lw:11});for(let i=0;i<16;i++)L.tree(60+rnd(i,1)*960,200+rnd(i,2)*1600,.35);const q=[[400,1240],[640,820],[860,560],[620,260]];q.forEach(([x,y],i)=>{if(u*4.6>i){glow(x,y,240,N,.7);for(let k=0;k<3;k++)box(x-70+k*50,y-40+(k%2)*24,44,50,{f:'#a59c7e',lw:6});dot(x,y+40,20,N)}})}],
["Hundreds of people",crowd(18,{h:400,y:1180,dy:200,c:6})],
["danced for days.",crowd(10,{h:500,y:1350,dy:260,c:5,bg:t=>old(t,{night:1})})],
["And today,",thing('news',{bg:'table',text:['WHY DID','THEY DANCE?'],s:1.15})],
["nobody can prove why.",(t)=>{BG.dark();glow(540,900,700,N,.4);dance(540,1600,1100,{...lady,long:-200,skin:'#5f7a52'},t)},{z1:1.15}],
...search('Dancing plague 1518'),
];
