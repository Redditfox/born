const K=require('./kit'),L=require('./lib'),{cast,lib}=require('./scenes'),{tunnel}=require('./picher').props;
const {at,shape,line,pl,sm,box,fill,dot,bg,glow,ell,tube,rnd,mix,out,person,close,armTo,W,H,INK,TAU}=K,N=L.N;
const C=cast({ward:2,girl:1,son:0,mom:{hair:'scarf',sc:'#6b2f28',pat:'#c9b98a'},you:{hair:'bun'}}),{face,asks,two,group,stand,back,eye,sleep,thing,place,town,many,gas,water,number,search,years,use,TH,BG,P}=lib(C),{kid,mom,dad,young,you,child,sib,boss,gran}=C;
const fan=(sp=1)=>(t,u)=>{shape(ell(0,0,390,390,30),{f:'#3b4240',lw:16,sh:70});shape(ell(0,0,330,330,28),{f:'#0b0c0a',lw:11});at(0,0,1,t*7*sp,()=>{for(let i=0;i<5;i++)at(0,0,1,i/5*TAU,()=>shape(sm(-20,-30,-90,-190,-50,-305,60,-300,50,-120,20,-30),{f:'#7d8582',lw:10,sh:30}))});dot(0,0,52,'#4b524f');for(let i=0;i<4;i++)at(0,0,1,i/4*Math.PI,()=>line([[-330,0],[330,0]],8,'rgba(20,22,18,.8)'))};
const rocks=(gl)=>(t,u)=>{for(let i=0;i<6;i++)at(-230+(i%3)*230,-110+Math.floor(i/3)*230,1.15,rnd(i)*3,()=>{if(gl)glow(0,0,190,N,.45);shape(pl(-90,-40,-20,-100,80,-60,100,40,10,90,-80,60),{f:gl?'#4f8a3a':'#5a5f5c',lw:11,sh:60});line([[-40,-20],[30,-50]],7,gl?'#c9ff9d':'#a9aca2')})};
const pull=(w,hand,ear,o={})=>(t,d,u)=>{sleep(w,{open:o.open||0,f:o.f})(t,d,u);const k=Math.sin(t*9)*10;ear?armTo(974+k,908,1.25,-1.0,'pinch',{skin:hand.skin,sleeve:hand.c.f}):armTo(702+k,973,1.25,-.75,'pinch',{skin:hand.skin,sleeve:hand.c.f})};
const breath=(lv)=>(t,d,u)=>{tunnel(0,0)(t);glow(540,1050,560,N,.5*lv);for(let i=0;i<7;i++){const q=(t*.35+i/7)%1;L.alpha((1-q)*.75*lv,()=>L.puffs(540+Math.sin(i*2)*120*q,1100-q*250,200+q*620,120+q*330,6,t,'#4fae3a',{r:.9}))}};
const beds=(n)=>(t,d,u)=>{BG.dark();const c=[...Array(12).keys()];for(const i of c){const x=200+(i%3)*340,y=330+Math.floor(i/3)*390;at(x,y,.52,0,()=>P.sleeper(0,0,1,{...[kid,mom,dad,sib,gran,you][i%6],open:i<n*u?0:1,look:[0,.2],hair:[kid,mom,dad,sib,gran,you][i%6].hair==='cap'?'short':[kid,mom,dad,sib,gran,you][i%6].hair},['#33505a','#5b3a34','#46543f'][i%3]))}};
const eyes=(t,d,u)=>{BG.neon();close(540,720,2.7,{...you,mouth:'talk',wide:.8,look:[0,.2]});for(const [x,y,s] of [[540,395,1],[415,430,.62],[665,430,.62]]){const e=out((u-.1)*3)*s;if(e>.05)at(x,y,e,0,()=>{shape(sm(-92,0,-40,-46,0,-54,40,-46,92,0,40,42,0,48,-40,42),{f:'#efeee2',lw:11});dot(Math.sin(t*5)*22,0,30,'#1c3d14');dot(Math.sin(t*5)*22,0,14,INK)})}};
const worms=(t,d,u)=>{sleep(child,{open:1,f:{wide:1,veins:1,mouth:'scream',look:[0,.8]}})(t,d,u);for(let i=0;i<13;i++){const x=90+rnd(i,1)*820,y=1130+rnd(i,2)*620,a=Math.sin(t*6+i)*26;glow(x+70,y,110,N,.3);tube([[x,y],[x+50,y-a],[x+100,y+a],[x+155,y-a*.6]],[26,30,28,16],{f:'#4fae3a',lw:8})}};
exports.cast=C;exports.props={fan,breath,beds,pull};
exports.meta={country:'KAZAKHSTAN',city:'Kalachi',geo:'Kazakhstan',lon:66.6,lat:51.9,music:'piano',say:{'Kalachi.':'Kah-lah-chee.','Kalachi sleeping village.':'Kah-lah-chee sleeping village.','In 2015,':'In twenty fifteen,'}};
exports.shots=[
["You're eight,",face(kid,{bg:'room'})],
["and your mom asks you",asks(mom,kid)],
["to wake your dad.",sleep(dad,{f:{hair:'short'}})],
["He works all night",place('night',{th:'pile',who:dad,y:1060})],
["under the ground.",tunnel(dad)],
["You pull his ear.",pull({...dad,hair:'short'},kid,1)],
["You pull his nose.",pull({...dad,hair:'short'},kid,0)],
["He's only pretending.",(t,d,u)=>sleep(dad,{open:u>.4?1:0,f:{hair:'short',mouth:u>.4?'smile':'flat'}})(t,d,u)],
["You ask him",two(dad,kid,{bg:'room',b:{mouth:'talk'}})],
["what he digs.",thing('shovel',{bg:'ground',s:1.3})],
["Just rocks, he says.",face(dad,{bg:'room2',mouth:'talk',look:[.7,.2]})],
["He says the tunnels",tunnel(0)],
["have bad breath.",breath(.35)],
["So the big fans",thing(fan(1),{bg:'brown',s:1.2})],
["never stop.",(t,d,u)=>{BG.night(t);at(540,960,.95,0,()=>fan(1.3)(t,u))},{z1:1.14}],
["The rocks go away",(t,d,u)=>{BG.field(t);at(mix(700,250,u),1130,1.1,0,()=>{TH.train();for(let i=0;i<5;i++)shape(pl(-370+i*155,-170,-330+i*155,-240,-270+i*155,-230,-250+i*155,-170),{f:'#5a5f5c',lw:8})})}],
["on a long, dark train.",(t,d,u)=>{BG.night(t);at(mix(420,900,u),1130,1.1,0,()=>TH.train({lit:0}))}],
["It's uranium.",thing(rocks(1),{bg:'neon',s:1.35}),{shake:14}],
["When you turn seventeen,",face(young,{bg:'day'})],
["the miners leave.",(t,d,u)=>{BG.dusk(t);for(let i=0;i<4;i++){const k=Math.sin(t*8+i);person(190+i*240+u*40,1560-(i%2)*70,620,{...[dad,sib,{...dad,c:boss.c},sib][i],back:1,pose:{legL:[k*.2,.05],legR:[-k*.2,-.05]}})}}],
["The fans stop.",(t,d,u)=>thing((q,v)=>fan(0)(1,v),{bg:'dark',s:1.2,r:0})(t,d,u)],
["Water fills the tunnels.",(t,d,u)=>{tunnel(0,0)(t);L.water(mix(1600,820,u),'#4f8596','#1f434f',t)}],
["Six thousand people",(t,d,u)=>{BG.street(t);for(let r=0;r<3;r++)for(let i=0;i<6;i++)person(60+i*195+(r%2)*80+u*50,1450+r*170,430,{...[sib,mom,dad,kid,gran,boss][(i+r*2)%6],side:1,pose:{legL:[Math.sin(t*8+i)*.4,0],legR:[-Math.sin(t*8+i)*.4,0],dir:1}})}],
["move away.",town({bg:'dusk',gone:1})],
["You stay",back(young,{bg:'field'})],
["in the village next door.",town({night:1})],
...years(you,{bg:'room',years:place('snow',{th:'school',y:1080}),only:breath(.7),begin:gas({th:(t,u)=>P.house(0,0,1.8,'#8a8468'),from:1700,to:1080})}),
["You're forty,",face(you,{bg:'nightroom'})],
["and your daughter",two(you,child,{bg:'room'})],
["won't wake up.",sleep(child)],
["You pull her ear.",pull(child,you,1)],
["You pull her nose.",pull(child,you,0)],
["She isn't pretending.",sleep(child,{shake:1,hand:you}),{z1:1.16}],
["She sleeps for two days.",(t,d,u)=>{BG.nightroom(t);at(540,820,1.35,0,()=>TH.clock({h:0,m:u*2880}))}],
["Then your neighbor",face(gran,{bg:'day',open:.35})],
["falls asleep at lunch.",(t,d,u)=>{BG.room2();close(540,mix(760,1010,out(u*1.6)),2.1,{...gran,open:.05,tilt:out(u*1.6)*.35,mouth:'o'});shape(pl(-60,1230,1140,1230,1140,2000,-60,2000),{f:'#5b4630',lw:12});shape(ell(540,1440,300,110,20),{f:'#cfcbb2',lw:10});shape(ell(540,1430,220,72,18),{f:'#8a5a2c',lw:7})}],
["Then one in four people.",beds(13)],
["When your daughter wakes,",(t,d,u)=>sleep(child,{open:u>.4?1:0,f:{wide:1}})(t,d,u)],
["she screams.",use('moynaq',16,{kid:'child'}),{shake:22}],
["She sees worms",worms,{shake:8}],
["in her bed.",thing('bed',{bg:'neon',s:1.05,y:1000})],
["She sees eyes",eye(child,{refl:()=>K.face({...you,wide:1})  ,rs:1.1})],
["on your forehead.",eyes,{shake:10}],
["Because this",sleep(child,{f:{skin:'#5f7a52'}})],
["isn't sleep.",face(child,{bg:'dark',open:.15,mouth:'o',tilt:.12})],
["It's the old tunnels.",tunnel(0,0)],
["They're breathing out.",breath(1),{z1:1.18}],
["And the creepiest part?",(t,d,u)=>L.creep({f:{...you},gl:N}),{z0:1,z1:1.2,cy:720}],
["In 2015,",number('2015')],
["the government said",face(boss,{bg:'room2',mouth:'talk'})],
["it was gas",gas({th:'school',from:1500,to:1000})],
["from the flooded tunnels.",(t,d,u)=>{tunnel(0,0)(t);L.water(1250,'#4f8596','#1f434f',t);for(let i=0;i<22;i++){const q=(t*.5+rnd(i,1))%1;dot(260+rnd(i,2)*560,1900-q*650,10+rnd(i,3)*16,N)}glow(540,1250,520,N,.4)}],
["Some scientists",two(boss,{...sib,age:'adult',c:{f:'#b9b8a4',v:1,col:1,btn:1}},{bg:'room2',b:{brow:-.5}})],
["still don't believe it.",face({...sib,age:'adult'},{bg:'room2',c:{f:'#b9b8a4',v:1,col:1,btn:1},look:[-.7,0],brow:-.4})],
["But hundreds of people",group([gran,you,dad,mom],{bg:'dusk'})],
["stayed.",town({bg:'snow'})],
["And every night,",place('night',{th:(t,u)=>P.house(0,150,2.4,'#6b4a38'),y:1000})],
["they went to bed anyway.",beds(0)],
...search('Kalachi sleeping village'),
];
