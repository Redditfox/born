const K=require('./kit'),L=require('./lib');const {createCanvas}=require('@napi-rs/canvas');const {shape,ell,pl,line,dot,glow,rnd,TAU,INK,fill,sm}=K;
const c=createCanvas(1080,1080),g=c.getContext('2d');K.begin(g,1,9);g.fillStyle='#1d2417';g.fillRect(0,0,1080,1080);glow(540,560,700,'#4dff2a',.45);
// map pin whose head is a wide bloodshot eye
shape([[250,470],[270,270],[540,140],[810,270],[830,470],[700,740],[540,1000,1],[380,740]],{f:'#d8492f',lw:26,sh:110});
shape(ell(540,450,232,220,24),{f:'#f2f1e4',lw:20,in:()=>{for(let i=0;i<14;i++){const a=i/14*TAU,p=k=>[540+Math.cos(a)*232*k+(rnd(i,k*10)-.5)*30,450+Math.sin(a)*220*k+(rnd(i,k*20)-.5)*30];line([p(1.05),p(.86),p(.7),p(.6)],8,'#8a2018')}
 dot(540,455,124,INK);dot(540,455,112,'#2f9a1c');for(let i=0;i<30;i++){const a=i/30*TAU;line([[540+Math.cos(a)*62,455+Math.sin(a)*62],[540+Math.cos(a)*104,455+Math.sin(a)*104]],7,'#0f3d08')}dot(540,455,58,'#060606');dot(494,408,24,'#fff')}});
require('fs').writeFileSync(__dirname+'/../out/avatar.png',c.toBuffer('image/png'));
