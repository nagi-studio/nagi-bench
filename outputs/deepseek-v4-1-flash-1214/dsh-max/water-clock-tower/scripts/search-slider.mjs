const P=[-2.5,5.02], xc=-1.86, phi0=-0.06, phi1=0.24;
const rot=(x,y,a)=>[x*Math.cos(a)-y*Math.sin(a), x*Math.sin(a)+y*Math.cos(a)];
const res=[];
for(let rA=0.35;rA<=1.0;rA+=0.05) for(let aA=-80;aA<=140;aA+=5) for(let l=0.4;l<=1.3;l+=0.05) for (const branch of [-1,1]) {
  const [ax0,ay0]=rot(rA*Math.cos(aA*Math.PI/180), rA*Math.sin(aA*Math.PI/180), phi0); const A0=[P[0]+ax0,P[1]+ay0];
  const [ax1,ay1]=rot(rA*Math.cos(aA*Math.PI/180), rA*Math.sin(aA*Math.PI/180), phi1); const A1=[P[0]+ax1,P[1]+ay1];
  const dx0=xc-A0[0], dx1=xc-A1[0]; if(Math.abs(dx0)>=l*0.95||Math.abs(dx1)>=l*0.95) continue;
  const B0=A0[1]+branch*Math.sqrt(l*l-dx0*dx0), B1=A1[1]+branch*Math.sqrt(l*l-dx1*dx1);
  const drop=B0-B1; if(drop<0.25||drop>0.42) continue;
  // pin B heights reasonable: B0 around 5.3-5.9, B1 4.95-5.5
  if(B0<5.25||B0>5.95||B1<4.9||B1>5.6) continue;
  // A pin must not sit inside wheel/collide: radial from wheel center (-2.15,3) >1.9
  if(Math.hypot(A0[0]+2.15,A0[1]-3)<1.9||Math.hypot(A1[0]+2.15,A1[1]-3)<1.9) continue;
  res.push({rA:+rA.toFixed(2),aA,r:l,branch,drop:+drop.toFixed(3),A0:A0.map(x=>+x.toFixed(2)),A1:A1.map(x=>+x.toFixed(2)),B0:+B0.toFixed(2),B1:+B1.toFixed(2)});
}
console.log('found',res.length);
res.sort((a,b)=>Math.abs(a.drop-0.32)-Math.abs(b.drop-0.32));
for(const r of res.slice(0,20)) console.log(JSON.stringify(r));
