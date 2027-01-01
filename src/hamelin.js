const K=require('./kit'),L=require('./lib'),{cast,lib}=require('./scenes'),{old}=require('./strasbourg').props;
const {at,shape,line,pl,sm,box,fill,dot,bg,glow,ell,tube,rnd,mix,mc,cl,out,person,close,armTo,W,H,INK,TAU}=K,N=L.N;
const C=cast({ward:1,girl:0,son:0,kid:{hair:'mess',c:{f:'#4a5a6c'}},mom:{hair:'scarf',sc:'#c9c2a4',pat:'#a9a38a',c:{f:'#6b3f3a',apron:'#b9b59a'}},dad:{hair:'crop',c:{f:'#5a4a34'}},you:{hair:'short',c:{f:'#46503a'}},child:{hair:'braids',c:{f:'#8a5a34'}},sib:{hair:'short',c:{f:'#8a7a3a'}},boss:{hair:'bald',must:0,c:{f:'#3a332a'}}}),{face,asks,two,group,stand,back,hold,walk,thing,place,many,number,search,years,use,TH,BG,P}=lib(C),{kid,mom,dad,you,child,sib,boss,gran}=C;
const KC=['#8a5a34','#4a5a6c','#6b3530','#46543f','#8a7a3a','#5a4a5c'],KH=['short','braids','mess','bob'];
const ki=(i,o={})=>({...kid,hair:KH[i%4],c:{f:KC[i%6]},...o});
const shoe=(o={})=>(t,u)=>{shape(sm(-190,-150,-40,-170,0,-60,120,10,230,60,240,140,-170,150,-220,40),{f:'#6b4a30',lw:14,sh:70});fill(ell(-116,-148,82,26,14),'#120d0c');line(sm(-60,-80,0,-30,50,0),9,'#3a2618');if(o.gl)glow(0,0,420,N,.3)};
const pipe=(t,u)=>{at(0,0,1,-.5,()=>{box(-340,-34,680,68,{f:'#8a6a3c',lw:13,sh:24});for(let i=0;i<6;i++)dot(-120+i*70,-4,14,INK);shape(pl(340,-34,420,-60,420,60,340,34),{f:'#6b4a24',lw:11})})};
const notes=(x,y,t,n=5,c='#d8d2b4')=>{for(let i=0;i<n;i++){const q=(t*.35+i/n)%1,xx=x+q*380+Math.sin(t*3+i*2)*40,yy=y-q*420;L.alpha(1-q,()=>{fill(ell(xx,yy,24,18,10),c);line([[xx+20,yy],[xx+20,yy-80]],9,c);line([[xx+20,yy-80],[xx+52,yy-58]],9,c)})}};
const piper=(x,y,h,t,o={})=>{const k=Math.sin(t*6);person(x,y,h,{age:'adult',hair:'bob',hc:'#3a2a1c',c:{f:'#7a2f2a',k:'stripe',c2:'#b9a04a',st:60},back:1,...o,pose:{armL:[-.55,-3.55+k*.05],armR:[.55,3.55+k*.05],legL:[k*.2,.05],legR:[-k*.2,-.05]}});if(o.back===0)tube([[x,y-h*.775],[x+h*.012,y-h*.66],[x+h*.02,y-h*.5]],[h*.024,h*.028,h*.06],{f:'#c9a24a',lw:9})};
const hill=(t,o={})=>{(o.bg||BG.dusk)(t);shape(sm(-60,1500,200,1180,520,1000,760,980,980,1120,1140,1260,1140,2000,-60,2000),{f:'#4b4a30',lw:12,sh:120});shape(sm(330,2000,420,1600,560,1320,640,1060,690,1050,700,1320,620,1600,640,2000),{f:'#8a8058',lw:9})};
const parade=(n,o={})=>(t,d,u)=>{hill(t,o);const m=o.fade?Math.round(n*(1-cl(u*1.25))):n;for(let i=m-1;i>=0;i--){const q=i/n,x=mix(600,670,1-q)+((i%3)-1)*mix(40,130,q),y=mix(1100,1830,q);person(x,y-Math.abs(Math.sin(t*8+i))*10,mix(130,400,q),ki(i,{back:1}))}if(!o.fade||u<.4)piper(665,1050,170,t);if(!o.fade)notes(680,930,t,4)};
const street=(n,o={})=>(t,d,u)=>{old(t,o);for(let i=0;i<n;i++){const k=Math.sin(t*9+i*2),x=((rnd(i,1)*900+u*260)%1100)-10;person(x,1480+(i%3)*130,470,ki(i,{side:1,mouth:'smile',pose:{legL:[k*.7,k*.6],legR:[-k*.7,-k*.6],armL:[-k*.6,-k*.5],armR:[k*.6,k*.7],dir:1,bob:-Math.abs(k)*14}}))}if(o.notes)notes(560,760,t,6)};
const under=(w)=>(t,d,u)=>{BG.room();at(540,1180,1.3,0,()=>TH.bed({c:'#6b3530'}));fill(pl(0,1340,1080,1340,1080,1560,0,1560),'rgba(8,8,6,.55)');close(540,1560,1.5,{...w,look:[Math.sin(t*3),-.2],wide:.7})};
const table=(hide)=>(t,d,u)=>{BG.room();shape(pl(-60,620,1140,620,1140,760,-60,760),{f:'#5b4630',lw:13});for(const x of [120,900])box(x,760,80,860,{f:'#4b3b29',lw:11});fill(pl(200,760,900,760,900,1620,200,1620),'rgba(8,8,6,.4)');at(560,1500,1.1,0,()=>shoe()(t,u))};
const plates=(n,empty)=>(t,d,u)=>{BG.table();for(let i=0;i<n;i++){const x=300+(i%2)*480,y=560+Math.floor(i/2)*620;shape(ell(x,y,190,150,22),{f:'#cfcbb2',lw:12,sh:30});shape(ell(x,y,130,100,20),{f:'#bdb899',lw:8});if(i!==empty)at(x,y,.34,rnd(i)-.5,()=>TH.bread());else glow(x,y,260,N,.35)}};
const dig=(t,d,u)=>{hill(t,{bg:BG.day});for(let i=0;i<4;i++){const k=Math.sin(t*6+i);person(180+i*240,1640+(i%2)*90,560,{...[dad,boss,mom,you][i],pose:{armR:[.6+k*.3,.9+k*.2],armL:[.2+k*.3,.7]}});tube([[250+i*240,1400+(i%2)*90+k*40],[290+i*240,1660+(i%2)*90+k*30]],[14,14],{f:'#7a5a34',lw:7})}};
const book=(o={})=>(t,u)=>{shape(pl(-430,-300,-20,-330,-20,330,-430,300),{f:'#cfc49c',lw:13,sh:60});shape(pl(430,-300,20,-330,20,330,430,300),{f:'#cfc49c',lw:13,sh:60});box(-22,-336,44,672,{f:'#6b4a30',lw:8});for(const s of [-1,1])for(let i=0;i<9;i++)if(!(o.n&&s>0&&i<4))line(sm(s*225-165,-220+i*56,s*225,-228+i*56,s*225+(160-rnd(i,s+2)*90),-220+i*56),6,'#5b4a34');const g=K.g;g.textAlign='center';g.fillStyle='#7a2018';if(o.n){g.font='150px Hand';g.fillText(o.n,225,-90)}};
const rats=(x0)=>(t,d,u)=>{BG.brown();for(let i=0;i<7;i++){const x=200+(i%3)*330,y=520+Math.floor(i/3)*380;at(x+Math.sin(t*7+i)*12,y,1,0,()=>{line(sm(120,40,200,60,240,10,280,40),11,'#8a6a64');shape(sm(-130,40,-90,-30,0,-70,110,-50,130,50,0,80),{f:'#4b453a',lw:11,sh:50});shape(ell(-60,-44,30,30,10),{f:'#6b5f50',lw:8});dot(-100,8,9,'#d8d2b4')})}const e=out((u-.35)*3);if(e>.02){line([[120,420],[mix(120,960,e),mix(420,1500,e)]],44,'#8a1f1a');line([[960,420],[mix(960,120,e),mix(420,1500,e)]],44,'#8a1f1a')}};
exports.cast=C;exports.props={shoe,pipe,piper,parade,hill,book,notes};
exports.meta={country:'GERMANY',city:'Hamelin',geo:'Germany',z:2.1,lon:9.36,lat:52.1,music:'box',say:{'Hamelin.':'Hamma-lin.',"It's June 1284.":"It's June, twelve eighty-four.",'Pied Piper 1284.':'Pied Piper, twelve eighty-four.'}};
exports.shots=[
["You're eight,",face(kid,{bg:'room'})],
["and your mom asks you",asks(mom,kid)],
["to put on your shoes.",thing(shoe(),{bg:'wood',s:1.5})],
["You can only find one.",face(kid,{bg:'room',look:[.2,.9],brow:.8})],
["It's June 1284.",number('1284')],
["Outside,",t=>old(t)],
["someone plays a pipe.",(t,d,u)=>{BG.brown();at(520,900,1.3,Math.sin(t*3)*.05,()=>pipe(t,u));notes(560,640,t,6)}],
["All the kids run out to see.",street(7,{notes:1})],
["Your brother too.",face(sib,{bg:t=>old(t),mouth:'smile',look:[.8,-.2]})],
["You look under the bed.",under(kid)],
["You look under the table.",table()],
["There it is.",thing(shoe(),{bg:'dark',s:1.6,grow:1})],
["You run outside.",walk(kid,{bg:t=>old(t),run:1})],
["The street is empty.",t=>{old(t,{sun:0});person(540,1680,520,{...kid,back:1})}],
["You can still hear the pipe.",(t,d,u)=>{face(kid,{bg:t=>old(t,{sun:0}),look:[.8,-.4]})(t,d,u);notes(640,560,t,4)}],
["You see them go up the hill.",parade(16,{bg:BG.day})],
["A hundred and thirty children.",parade(26),{z1:1.12}],
["Your brother turns around.",t=>{hill(t);person(540,1560,820,{...sib,mouth:'flat',wide:.6})}],
["He waves.",t=>{hill(t);const k=Math.sin(t*9)*.3;person(540,1560,820,{...sib,mouth:'smile',wide:.8,pose:{armR:[2.6+k,2.9+k],armL:[-.2,-.1]}})}],
["Then the music stops.",parade(26,{fade:1})],
["And nobody's there.",t=>{hill(t);person(300,1780,420,{...kid,back:1})}],
["The grown-ups dig.",dig],
["They call every name.",face(mom,{bg:'dusk',mouth:'scream',look:[.6,-.2]})],
["They find nothing.",thing('hole',{bg:'ground',s:1.1,y:960})],
["Every night, Mom still sets",plates(4,-1)],
["your brother's plate.",plates(4,3),{z0:1,z1:1.3,cx:780,cy:1180}],
["Because this",thing(book(),{bg:'table',s:1.1})],
["isn't a fairy tale.",face(kid,{bg:'dark',wide:1,veins:1})],
["It's in the old records.",thing(book({n:'130'}),{bg:'table',s:1.1,gl:.5}),{z0:1,z1:1.3,cx:740,cy:800,shake:10}],
...years(you,{bg:'room',years:t=>old(t,{night:1}),only:(t,d,u)=>{old(t,{night:1});notes(420,900,t,5,N)},begin:(t,d,u)=>{hill(t,{bg:BG.night});glow(665,980,420,N,.7);piper(665,1050,230,t,{})}}),
["You're forty,",face(you,{bg:'nightroom'})],
["and your daughter",two(you,child,{bg:'room'})],
["can't find her shoe.",face(child,{bg:'room',mouth:'talk',look:[.2,.6],brow:.8})],
["You say you haven't seen it.",face(you,{bg:'room',mouth:'talk',look:[.9,0]})],
["It's behind your back.",(t,d,u)=>{BG.room();person(540,2050,1500,{...you,back:1,pose:{armR:[.15,-1],armL:[-.15,1]}});at(540,1330,.75,0,()=>shoe({gl:1})(t,u))}],
["Because outside,",t=>{L.room('#33372c','#22241b');L.window(240,420,600,760,()=>{fill([[200,400],[880,400],[880,1200],[200,1200]],'#1a2430');L.moon(700,560,54);notes(360,1060,t,5,N)})}],
["someone plays a pipe.",t=>{old(t,{night:1});glow(540,1300,620,N,.45);piper(540,1620,900,t,{back:0,open:.9,skin:'#5f7a52'})},{z1:1.18}],
["And the creepiest part?",(t,d,u)=>L.creep({f:{...you},gl:N}),{z0:1,z1:1.2,cy:720}],
["The oldest story",thing(book(),{bg:'table',s:1.1})],
["doesn't have any rats.",rats()],
["Those came centuries later.",number('1559')],
["It just says a piper came,",t=>{BG.dusk(t);piper(540,1560,900,t,{back:0})}],
["and 130 children were gone.",(t,d,u)=>{hill(t,{bg:BG.night});for(let i=0;i<26;i++){const q=i/26;L.alpha(Math.max(0,1-u*1.3),()=>person(600+((i%3)-1)*mix(40,130,q),mix(1100,1830,q),mix(130,400,q),ki(i,{back:1})))}}],
["And on the last street",t=>old(t,{night:1})],
["they walked down,",(t,d,u)=>{old(t,{night:1});for(let i=0;i<12;i++)at(540+(i%2?60:-60)+Math.sin(i)*20,1850-i*48,.16*(1-i*.05),-1.4,()=>L.alpha(cl(u*16-i),()=>shape(ell(0,0,150,62,14),{f:'#1b1810',lw:10})))}],
["music was banned for centuries.",use('strasbourg',33),{z1:1.15}],
...search('Pied Piper 1284'),
];
