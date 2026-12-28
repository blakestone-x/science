// JavaScript, standard double precision. Run with Node.js. Synthetic exact-model transfer; no empirical data.

const C=(r,i=0)=>[r,i],add=(a,b)=>[a[0]+b[0],a[1]+b[1]],neg=a=>[-a[0],-a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]],div=(a,b)=>{const d=b[0]*b[0]+b[1]*b[1];return [(a[0]*b[0]+a[1]*b[1])/d,(a[1]*b[0]-a[0]*b[1])/d]},scale=(a,x)=>[a[0]*x,a[1]*x],abs=a=>Math.hypot(...a),exp=a=>scale([Math.cos(a[1]),Math.sin(a[1])],Math.exp(a[0])),sqrt=a=>{const r=abs(a);return [Math.sqrt(Math.max(0,(r+a[0])/2)),(a[1]<0?-1:1)*Math.sqrt(Math.max(0,(r-a[0])/2))]},cosh=a=>scale(add(exp(a),exp(neg(a))),.5),sinh=a=>scale(sub(exp(a),exp(neg(a))),.5);
function transfer(theta,w){
 const [u1,u2,c1,c2]=theta,p=c1/u1,q=c2/u2;
 const a=C(p,w/u1),b=C(q,w/u2),W=add(a,b),D=sqrt(sub(scale(mul(W,W),.25),C(p*q)));
 const sinhc=abs(D)<1e-6?add(C(1),scale(mul(D,D),1/6)):div(sinh(D),D);
 const den=add(cosh(D),mul(scale(W,.5),sinhc));
 return div(exp(scale(sub(a,b),.5)),den);
}
const map=(x,ws)=>ws.flatMap(w=>transfer(x.map(Math.exp),w));
const norm=a=>Math.hypot(...a),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),diff=(a,b)=>a.map((x,i)=>x-b[i]),J=(x,ws)=>{const h=1e-5;return [0,1,2,3].map(j=>{const a=x.slice(),b=x.slice();a[j]+=h;b[j]-=h;return diff(map(a,ws),map(b,ws)).map(v=>v/(2*h));});};
function solve(A,b){const a=A.map((r,i)=>[...r,b[i]]),n=b.length;for(let k=0;k<n;k++){let j=k;for(let i=k+1;i<n;i++)if(Math.abs(a[i][k])>Math.abs(a[j][k]))j=i;[a[k],a[j]]=[a[j],a[k]];if(Math.abs(a[k][k])<1e-18)return null;const d=a[k][k];for(let l=k;l<=n;l++)a[k][l]/=d;for(let i=0;i<n;i++)if(i!==k){const c=a[i][k];for(let l=k;l<=n;l++)a[i][l]-=c*a[k][l];}}return a.map(r=>r[n]);}
function fit(y,ws,x0){let x=x0.slice(),lambda=1e-4,iter=0;let e=norm(diff(map(x,ws),y));for(;iter<300;iter++){const Y=map(x,ws),r=diff(Y,y),j=J(x,ws),G=j.map(a=>j.map(b=>dot(a,b))),g=j.map(a=>dot(a,r));for(let k=0;k<4;k++)G[k][k]+=lambda;const dx=solve(G,g.map(z=>-z));if(!dx)break;const z=x.map((a,k)=>Math.max(Math.log(.25),Math.min(Math.log(4),a+dx[k])));const e2=norm(diff(map(z,ws),y));if(e2<e){x=z;if(Math.abs(e-e2)<1e-13||norm(dx)<1e-10){e=e2;break;}e=e2;lambda=Math.max(1e-12,lambda/3);}else{lambda*=8;if(lambda>1e12)break;}}return {theta:x.map(Math.exp),residual:e,iter};}
function eigenvalues(A){A=A.map(a=>a.slice());for(let k=0;k<100;k++){let p=0,q=1,m=0;for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)if(Math.abs(A[i][j])>m){m=Math.abs(A[i][j]);p=i;q=j;}if(m<1e-14)break;const phi=.5*Math.atan2(2*A[p][q],A[q][q]-A[p][p]),c=Math.cos(phi),s=Math.sin(phi),a=A[p][p],b=A[q][q],d=A[p][q];for(let i=0;i<4;i++)if(i!==p&&i!==q){const v=A[i][p],w=A[i][q];A[i][p]=A[p][i]=c*v-s*w;A[i][q]=A[q][i]=s*v+c*w;}A[p][p]=c*c*a-2*s*c*d+s*s*b;A[q][q]=s*s*a+2*s*c*d+c*c*b;A[p][q]=A[q][p]=0;}return A.map((r,i)=>r[i]).sort((a,b)=>a-b);}
let seed=20261229;function rng(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296;}function gauss(){return Math.sqrt(-2*Math.log(Math.max(1e-15,rng())))*Math.cos(2*Math.PI*rng());}
const truth=[1.3,.9,.7,1.1],trueX=truth.map(Math.log),wide=[.19,.37,.73,1.19,1.91,2.83,3.97,5.23,6.81],narrow=Array.from({length:9},(_,i)=>1+.025*i);
function trial(ws,noise){const z=map(trueX,ws),mx=Math.max(...z.map(Math.abs)),y=z.map(a=>a+noise*mx*gauss());let best=null;for(let k=0;k<24;k++){const start=k===0?[1,1,1,1].map(Math.log):Array.from({length:4},()=>Math.log(.45+1.8*rng()));const a=fit(y,ws,start);if(!best||a.residual<best.residual)best=a;}return {noise,fit:best.theta.map(v=>Number(v.toPrecision(8))),residual:best.residual,maxRelativeError:Math.max(...best.theta.map((v,i)=>Math.abs(v/truth[i]-1)))};}

function avgC(k,T){return Math.abs(k)<1e-14?1:Math.sin(k*T)/(k*T);}
function avgS(k,T){return Math.abs(k)<1e-14?0:2*Math.sin(k*T/2)**2/(k*T);}
function gram(ws,T){return Array.from({length:2*ws.length},(_,i)=>Array.from({length:2*ws.length},(_,j)=>{const a=ws[i>>1],b=ws[j>>1];if(!(i%2)&&!(j%2))return .5*(avgC(a-b,T)+avgC(a+b,T));if(i%2&&j%2)return .5*(avgC(a-b,T)-avgC(a+b,T));if(!(i%2))return -.5*(avgS(a+b,T)+avgS(b-a,T));return -.5*(avgS(a+b,T)+avgS(a-b,T));}));}
for(const [name,ws] of [['wide',wide],['narrow',narrow]]){const z=map(trueX,ws);for(const T of [50,500,5000]){const G=gram(ws,T),rhs=G.map(r=>dot(r,z)),y=solve(G,rhs);console.log({name,T,maxCoefficientError:y?Math.max(...diff(y,z).map(Math.abs)):null});}}
