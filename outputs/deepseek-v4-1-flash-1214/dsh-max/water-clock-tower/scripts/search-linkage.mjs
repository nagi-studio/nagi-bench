const P_L=[-2.5,5.02], P_C=[-1.38,5.08], alpha=0.38, phi0=-0.06, phi1=0.24;
function rot(p,a){const c=Math.cos(a),s=Math.sin(a);return [p[0]*c-p[1]*s,p[0]*s+p[1]*c];}
const best=[];
for(let rA=0.45;rA<=1.0;rA+=0.05) for(let aA=-40;aA<=70;aA+=5) for(let rB=0.15;rB<=0.55;rB+=0.025) for(let aB=-90;aB<=110;aB+=5){
  const Al=rot([rA*Math.cos(aA*Math.PI/180), rA*Math.sin(aA*Math.PI/180)], phi1);
  const A0=rot([rA*Math.cos(aA*Math.PI/180), rA*Math.sin(aA*Math.PI/180)], phi0);
  const A0w=[P_L[0]+A0[0],P_L[1]+A0[1]], Alw=[P_L[0]+Al[0],P_L[1]+Al[1]];
  const Bl=rot([rB*Math.cos(aB*Math.PI/180), rB*Math.sin(aB*Math.PI/180)], 0);
  const B0=rot([rB*Math.cos(aB*Math.PI/180), rB*Math.sin(aB*Math.PI/180)], -alpha);
  const B0w=[P_C[0]+B0[0],P_C[1]+B0[1]], Blw=[P_C[0]+Bl[0],P_C[1]+Bl[1]];
  const L0=Math.hypot(B0w[0]-A0w[0],B0w[1]-A0w[1]), L1=Math.hypot(Blw[0]-Alw[0],Blw[1]-Alw[1]);
  const err=Math.abs(L0-L1); if(err>0.01) continue;
  // avoid pins too close to pivots; rod length reasonable
  if(L0<0.28||L0>1.0) continue;
  // transmission angles: angle between rod and B arm at both positions
  const rod0=[A0w[0]-B0w[0],A0w[1]-B0w[1]], arm0=B0; const cosT0=Math.abs((rod0[0]*arm0[0]+rod0[1]*arm0[1])/(L0*rB));
  const rod1=[Alw[0]-Blw[0],Alw[1]-Blw[1]], arm1=Bl; const cosT1=Math.abs((rod1[0]*arm1[0]+rod1[1]*arm1[1])/(L1*rB));
  const minSin=Math.min(Math.sqrt(1-Math.min(1,cosT0*cosT0)),Math.sqrt(1-Math.min(1,cosT1*cosT1)));
  if(minSin<0.55) continue;
  // collision sanity: pins should be away from wheel center (-2.15,3) by >1.9
  const d0=Math.hypot(B0w[0]+2.15,B0w[1]-3), d1=Math.hypot(Blw[0]+2.15,Blw[1]-3);
  if(d0<1.9||d1<1.9) continue;
  best.push({rA,aA,rB,aB,L0,err,minSin,A0w,Alw,B0w,Blw});
}
best.sort((a,b)=>b.minSin-a.minSin);
console.log('found',best.length);
for(const b of best.slice(0,12)) console.log(JSON.stringify({rA:+b.rA.toFixed(2),aA:b.aA,rB:+b.rB.toFixed(3),aB:b.aB,L:+b.L0.toFixed(3),sin:+b.minSin.toFixed(2),A0:b.A0w.map(x=>+x.toFixed(2)),Al:b.Alw.map(x=>+x.toFixed(2)),B0:b.B0w.map(x=>+x.toFixed(2)),Bl:b.Blw.map(x=>+x.toFixed(2))}));
