const P=[-2.5,5.02], xc=-1.909, rA=.45, aA=140*Math.PI/180, l=1.14;
const rot=(x,y,a)=>[x*Math.cos(a)-y*Math.sin(a), x*Math.sin(a)+y*Math.cos(a)];
for (let d=-8; d<=18; d+=2) {
  const phi=d*Math.PI/180; const [ax,ay]=rot(rA*Math.cos(aA),rA*Math.sin(aA),phi); const A=[P[0]+ax,P[1]+ay]; const dx=xc-A[0]; const ok=Math.abs(dx)<l;
  if(!ok){console.log(d,'no sol');continue;}
  const Bplus=A[1]+Math.sqrt(l*l-dx*dx), Bminus=A[1]-Math.sqrt(l*l-dx*dx);
  console.log(`phi=${d} A=(${A[0].toFixed(2)},${A[1].toFixed(2)}) B+=${Bplus.toFixed(3)} B-=${Bminus.toFixed(3)}`);
}
