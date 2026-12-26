/* Canvas map of real Chennai streets, plus a routable graph. Data (c) OpenStreetMap contributors. */
(function(){
const D=window.CHENNAI,N=D.nodes.length/2,E=D.edges,T=1000;
const nx=i=>D.nodes[i*2],ny=i=>D.nodes[i*2+1];
const pts=e=>{const o=[[nx(e[0]),ny(e[0])]];if(e[6]){let[x,y]=o[0];for(let i=0;i<e[6].length;i+=2){x+=e[6][i];y+=e[6][i+1];o.push([x,y])}}o.push([nx(e[1]),ny(e[1])]);return o};
/* graph */
const out=Array.from({length:N},()=>[]);
E.forEach((e,i)=>{out[e[0]].push([e[1],i,0]);if(!e[4])out[e[1]].push([e[0],i,1])});
const outWalk=Array.from({length:N},()=>[]);E.forEach((e,i)=>{outWalk[e[0]].push([e[1],i,0]);outWalk[e[1]].push([e[0],i,1])});
/* tiles for drawing */
const tw=Math.ceil(D.w/T),th=Math.ceil(D.h/T),tiles=Array.from({length:tw*th},()=>({e:[]}));
const tk=(x,y)=>B.clamp(x/T|0,0,tw-1)+B.clamp(y/T|0,0,th-1)*tw;
E.forEach((e,i)=>{const p=pts(e),m=p[p.length>>1];tiles[tk(m[0],m[1])].e.push(i)});
const nodeGrid=new Map();for(let i=0;i<N;i++){const k=(nx(i)/200|0)+','+(ny(i)/200|0);(nodeGrid.get(k)||nodeGrid.set(k,[]).get(k)).push(i)}
function nearest(x,y,maxCls=9){let b=-1,bd=1e9;const cx=x/200|0,cy=y/200|0;for(let r=0;r<12&&(b<0||r<2);r++)for(let i=cx-r;i<=cx+r;i++)for(let j=cy-r;j<=cy+r;j++){if(r&&Math.max(Math.abs(i-cx),Math.abs(j-cy))!==r)continue;for(const n of nodeGrid.get(i+','+j)||[]){const d=(nx(n)-x)**2+(ny(n)-y)**2;if(d<bd&&(maxCls>8||out[n].some(o=>E[o[1]][2]<=maxCls))){bd=d;b=n}}}return b}

/* speeds and traffic */
const SPEED=[52,36,31,27,21,16,30].map(k=>k/3.6);
const HOT=[[5700,4900],[7900,5200],[3300,8200],[6200,9900],[9100,5600],[7300,2600],[4400,10900],[6600,6900]];
const traffic={hour:Math.round((new Date().getHours()+new Date().getMinutes()/60)*2)/2%24,rain:0,blocked:new Set(),mult:1};
const jam=h=>.28+.62*Math.exp(-((h-9.3)**2)/3.2)+.78*Math.exp(-((h-18.7)**2)/4.5)+.12*Math.exp(-((h-13.5)**2)/3);
const hot=E.map((e,i)=>{const x=nx(e[0]),y=ny(e[0]);let c=0;for(const[a,b]of HOT)c+=Math.exp(-((x-a)**2+(y-b)**2)/1.1e6);return Math.min(1,(.35+c*.8)*(e[2]<=3?1:.45)*(.6+.8*B.hash(D.names[e[3]]+(i%7>4?i>>4:''))))});
const slow=i=>1+hot[i]*jam(traffic.hour)*1.55*traffic.mult+traffic.rain*.45;
const secs=i=>traffic.blocked.has(i)?1e7:E[i][5]/SPEED[E[i][2]]*slow(i)+(E[i][2]<=3?1.5:2.5);

let _pk='',_pace=0;const pace=()=>{const k=[traffic.hour,traffic.rain,traffic.mult].join();if(k!==_pk){_pk=k;_pace=Infinity;for(let i=0;i<E.length;i++)if(E[i][5]>40){const v=secs(i)/E[i][5];if(v<_pace)_pace=v}}return _pace};
class Heap{constructor(){this.a=[]}push(k,v){const a=this.a;let i=a.length;a.push([k,v]);while(i){const p=i-1>>1;if(a[p][0]<=a[i][0])break;[a[p],a[i]]=[a[i],a[p]];i=p}}pop(){const a=this.a,t=a[0],l=a.pop();if(a.length){a[0]=l;let i=0;for(;;){let c=2*i+1;if(c>=a.length)break;if(c+1<a.length&&a[c+1][0]<a[c][0])c++;if(a[i][0]<=a[c][0])break;[a[c],a[i]]=[a[i],a[c]];i=c}}return t}get size(){return this.a.length}}

/* Dijkstra when h=0, A* otherwise. Returns the path and the exact order in which junctions were explored. */
function route(s,t,o={}){
 const mode=o.mode||'car',walk=mode==='walk',g=walk?outWalk:out,vmax=walk?1.35:mode==='bike'?12:SPEED[0];
 const cost=o.cost||(walk?i=>traffic.blocked.has(i)?1e7:E[i][5]/1.3:mode==='bike'?i=>traffic.blocked.has(i)?1e7:E[i][5]/Math.min(SPEED[E[i][2]],10.500)*(1+(slow(i)-1)*.45)+1:secs);
 const pc=o.cost?o.pace||0:walk||mode==='bike'?1/vmax:pace(),h=o.algo==='dijkstra'?()=>0:n=>Math.hypot(nx(n)-nx(t),ny(n)-ny(t))*pc;
 const dist=new Float64Array(N).fill(Infinity),prev=new Int32Array(N).fill(-1),pe=new Int32Array(N).fill(-1),done=new Uint8Array(N),order=[],H=new Heap();
 dist[s]=0;H.push(h(s),s);
 while(H.size){const u=H.pop()[1];if(done[u])continue;done[u]=1;order.push(u);if(u===t)break;for(const[v,i]of g[u]){if(done[v])continue;let c=cost(i);if(o.penal?.has(i))c*=1.6;const d=dist[u]+c;if(d<dist[v]){dist[v]=d;prev[v]=u;pe[v]=i;H.push(d+h(v),v)}}}
 if(!isFinite(dist[t]))return null;
 const ns=[t],es=[];let u=t;while(u!==s){es.unshift(pe[u]);u=prev[u];ns.unshift(u)}
 const line=[];let len=0,time=0;es.forEach((i,k)=>{let p=pts(E[i]);if(E[i][0]!==ns[k])p=p.reverse();if(k)p.shift();line.push(...p);len+=E[i][5];time+=cost(i)});
 return{nodes:ns,edges:es,line:line.length?line:[[nx(s),ny(s)]],len,time,order,explored:order.length}}
/* second and third choices: make the first route's roads more expensive and search again */
const alternatives=function(s,t,o){const a=route(s,t,o);if(!a)return[];a._s=new Set(a.edges);const pen=new Set(a.edges.slice(2,-2)),r=[a];for(let k=0;k<2;k++){const b=route(s,t,{...o,penal:pen});if(!b)break;b._s=new Set(b.edges);const base=b.edges.reduce((q,i)=>q+(o?.mode==='walk'?E[i][5]/1.3:secs(i)),0);if(!o?.mode||o.mode==='car')b.time=base;const same=b.edges.filter(e=>r.some(x=>x._s.has(e))).reduce((q,i)=>q+E[i][5],0);if(same/b.len<.7&&b.time<a.time*1.8)r.push(b);b.edges.forEach(e=>pen.add(e))}return r.sort((x,y)=>x.time-y.time)};
function steps(r){const o=[];let ang=null;r.edges.forEach((i,k)=>{let p=pts(E[i]);if(E[i][0]!==r.nodes[k])p=p.reverse();const n=D.names[E[i][3]]||'',a0=Math.atan2(p[1][1]-p[0][1],p[1][0]-p[0][0]),L=p.length,a1=Math.atan2(p[L-1][1]-p[L-2][1],p[L-1][0]-p[L-2][0]);const last=o[o.length-1];let d=ang===null?0:((a0-ang)*180/Math.PI+540)%360-180;if(!last||(n&&n!==last.name&&(last.name||last.len>40)&&(Math.abs(d)>28||last.len>150))||Math.abs(d)>55)o.push({name:n,len:E[i][5],turn:!last?'start':d>120||d<-120?'uturn':d>28?'right':d<-28?'left':'straight',at:p[0]});else{last.len+=E[i][5];if(!last.name)last.name=n}ang=a1});return o}
const along=(line)=>{const c=[0];for(let i=1;i<line.length;i++)c.push(c[i-1]+Math.hypot(line[i][0]-line[i-1][0],line[i][1]-line[i-1][1]));const L=c[c.length-1]||1;return{len:L,at(f){const d=B.clamp(f,0,1)*L;let i=1;while(i<c.length-1&&c[i]<d)i++;if(line.length<2)return{x:line[0][0],y:line[0][1],a:0,i:0};const t=(d-c[i-1])/((c[i]-c[i-1])||1),[ax,ay]=line[i-1],[bx,by]=line[i];return{x:B.lerp(ax,bx,t),y:B.lerp(ay,by,t),a:Math.atan2(by-ay,bx-ax),i}}}};

/* styles */
const ST={
 google:{land:'#f6f5f3',water:'#90daee',park:'#cdf2d9',beach:'#f8edd2',edu:'#eceef4',hosp:'#fbe9ea',comm:'#fbf5ea',ind:'#eff0f2',road:['#8ba5c1','#aebfd2','#c3cfdc','#d5dde6','#fff','#fff','#aebfd2'],edge:['#7089a8','#92a6bd','#a9b8c8','#bcc8d4','#dfe4e9','#e3e6ea','#92a6bd'],label:'#4a5a6c',place:'#4d5b69',rail:'#b9c0c8',metro:'#7a96b8'},
 uber:{land:'#f2f2f1',water:'#bfdcea',park:'#d8ead2',beach:'#f1ead9',edu:'#eceae6',hosp:'#f0e7e5',comm:'#f2efe9',ind:'#ebebea',road:['#fff','#fff','#fff','#fff','#fff','#fff','#fff'],edge:['#c9ccd0','#cfd2d5','#d5d8da','#dcdee0','#e4e5e6','#e7e8e9','#cfd2d5'],label:'#6a6d71',place:'#55585c',rail:'#cfd1d4',metro:'#c2c5c9'}};
const W=[[11,4],[9.500,3.5],[8,3],[6.500,2.4],[4.800,1.200],[4.200,.9],[6,2]];
const POI={hospital:['#e8453c','cross'],restaurant:['#f0801f','utensils'],cafe:['#f0801f','coffee'],hotel:['#d9418b','hotel'],cinema:['#1a9aa0','film'],mall:['#3b78e7','shopping-bag'],supermarket:['#3b78e7','shopping-cart'],place_of_worship:['#6b7a89','landmark'],museum:['#1a9aa0','landmark'],attraction:['#1a9aa0','camera'],fuel:['#3b78e7','fuel'],station:['#3569b5','train-front'],planetarium:['#1a9aa0','star']};
const PIM={};for(const k in POI){const im=new Image();im.src='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="${POI[k][0]}" stroke="#fff" stroke-width="1.4"/><g transform="translate(5.400 5.400) scale(.55)" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${ICONS[POI[k][1]]}</g></svg>`);PIM[k]=im}
const areaP=new Map();
function areaPaths(){if(areaP.size)return;for(const a of D.areas){let p=areaP.get(a[0]);if(!p)areaP.set(a[0],p=new Path2D());for(const r of a[2]){p.moveTo(r[0],r[1]);for(let i=2;i<r.length;i+=2)p.lineTo(r[i],r[i+1]);p.closePath()}}
 const s=new Path2D();const r=D.sea[0];s.moveTo(r[0],r[1]);for(let i=2;i<r.length;i+=2)s.lineTo(r[i],r[i+1]);s.lineTo(4e4,-4000);s.lineTo(4e4,3e4);s.lineTo(r[0],3e4);s.closePath();areaP.set('sea',s);
 for(const[k,l]of D.lines){let p=areaP.get('l'+k);if(!p)areaP.set('l'+k,p=new Path2D());p.moveTo(l[0],l[1]);for(let i=2;i<l.length;i+=2)p.lineTo(l[i],l[i+1])}}
function tilePaths(t){if(t.p)return t.p;t.p=[];for(const i of t.e){const e=E[i],q=t.p[e[2]]||(t.p[e[2]]=new Path2D()),p=pts(e);q.moveTo(p[0][0],p[0][1]);for(let k=1;k<p.length;k++)q.lineTo(p[k][0],p[k][1])}return t.p}
const mctx=document.createElement('canvas').getContext('2d');

class MapView{
 constructor(cv,o={}){Object.assign(this,{cv,x:6500,y:6500,z:.12,style:'google',poi:true,pad:[0,0,0,0],min:.045,max:2.2,font:'"Google Sans",Roboto,sans-serif',layers:[]},o);this.c=cv.getContext('2d');this.lab={};this.size();if(o.interactive!==false)this.bind();addEventListener('bta-fit',()=>this.size());new ResizeObserver(()=>this.size()).observe(cv);this.draw();document.fonts?.ready.then(()=>{this.lab={};this.draw()});setTimeout(()=>this.draw(),600)}
 size(){const w=this.cv.clientWidth,h=this.cv.clientHeight,d=Math.min(2.5,(devicePixelRatio||1)*Math.max(.8,B.scale));if(!w||(w===this.w&&h===this.h&&d===this.d))return;this.w=w;this.h=h;this.d=d;this.cv.width=w*d;this.cv.height=h*d;this.draw(1)}
 cx(){return(this.w+this.pad[3]-this.pad[1])/2}cy(){return(this.h+this.pad[0]-this.pad[2])/2}
 to(x,y){return[(x-this.x)*this.z+this.cx(),(y-this.y)*this.z+this.cy()]}
 from(px,py){return[(px-this.cx())/this.z+this.x,(py-this.cy())/this.z+this.y]}
 zoomAt(f,px=this.cx(),py=this.cy()){const[a,b]=this.from(px,py);this.z=B.clamp(this.z*f,this.min,this.max);const[c,d]=this.from(px,py);this.x+=a-c;this.y+=b-d;this.lim();this.draw();this.onmove?.()}
 lim(){this.x=B.clamp(this.x,0,D.w);this.y=B.clamp(this.y,0,D.h)}
 fly(x,y,z=this.z,ms=700){cancelAnimationFrame(this.fa);const s=[this.x,this.y,Math.log(this.z)],t0=performance.now(),lz=Math.log(B.clamp(z,this.min,this.max));return new Promise(r=>{const f=t=>{const k=B.clamp((t-t0)/ms,0,1),e=k<.5?4*k**3:1-(-2*k+2)**3/2;this.x=B.lerp(s[0],x,e);this.y=B.lerp(s[1],y,e);this.z=Math.exp(B.lerp(s[2],lz,e));this.draw();k<1?this.fa=requestAnimationFrame(f):r()};this.fa=requestAnimationFrame(f)})}
 fitPts(p,ms=800,m=50){const xs=p.map(q=>q[0]),ys=p.map(q=>q[1]),a=Math.min(...xs),b=Math.max(...xs),c=Math.min(...ys),d=Math.max(...ys);const w=this.w-this.pad[1]-this.pad[3]-m*2,h=this.h-this.pad[0]-this.pad[2]-m*2;return this.fly((a+b)/2,(c+d)/2,Math.min(w/Math.max(b-a,150),h/Math.max(d-c,150),1.1),ms)}
 bind(){const cv=this.cv,P=new Map();let mv=0,pd;const pos=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*this.w/r.width,(e.clientY-r.top)*this.h/r.height]};cv.style.touchAction='none';
  cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);P.set(e.pointerId,pos(e));mv=0;pd=0;cancelAnimationFrame(this.fa)});
  cv.addEventListener('pointermove',e=>{const p=pos(e);if(!P.has(e.pointerId)){this.onhover?.(...p);return}const o=P.get(e.pointerId);P.set(e.pointerId,p);if(P.size===2){const[a,b]=[...P.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pd)this.zoomAt(d/pd,(a[0]+b[0])/2,(a[1]+b[1])/2);pd=d;mv=99;return}mv+=Math.abs(p[0]-o[0])+Math.abs(p[1]-o[1]);if(mv<4)return;this.x-=(p[0]-o[0])/this.z;this.y-=(p[1]-o[1])/this.z;this.lim();this.draw();this.onmove?.(1)});
  const up=e=>{if(P.has(e.pointerId)&&mv<4&&e.type==='pointerup')this.onclick?.(...pos(e));P.delete(e.pointerId);pd=0};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  cv.addEventListener('wheel',e=>{e.preventDefault();this.zoomAt(Math.exp(-e.deltaY*(e.ctrlKey?.012:.0022)),...pos(e))},{passive:false});
  cv.addEventListener('dblclick',e=>this.zoomAt(1.8,...pos(e)))}
 draw(now){if(now){this._d();return}if(this.q)return;this.q=requestAnimationFrame(()=>{this.q=0;this._d()})}
 vis(){const[a,b]=this.from(0,0),[c,d]=this.from(this.w,this.h),o=[];for(let j=Math.max(0,Math.floor(b/T-.4));j<=Math.min(th-1,Math.floor(d/T+.4));j++)for(let i=Math.max(0,Math.floor(a/T-.4));i<=Math.min(tw-1,Math.floor(c/T+.4));i++)o.push(tiles[i+j*tw]);return o}
 _d(){if(!this.w)return;areaPaths();const c=this.c,z=this.z,S=ST[this.style],d=this.d;c.setTransform(d,0,0,d,0,0);c.fillStyle=S.land;c.fillRect(0,0,this.w,this.h);
  const M=()=>c.setTransform(d*z,0,0,d*z,d*(this.cx()-this.x*z),d*(this.cy()-this.y*z));M();c.lineJoin=c.lineCap='round';
  for(const k of['ind','comm','edu','hosp','park','beach']){const p=areaP.get(k);if(p){c.fillStyle=S[k];c.fill(p,'evenodd')}}
  c.fillStyle=S.water;c.fill(areaP.get('sea'));c.fill(areaP.get('water'),'evenodd');c.strokeStyle=S.water;for(const[k,w]of[['lriver',14],['lcanal',7]])if(areaP.get(k)){c.lineWidth=Math.max(w,1.5/z);c.stroke(areaP.get(k))}
  if(areaP.get('lrunway')){c.strokeStyle='#d9dde4';c.lineWidth=45;c.stroke(areaP.get('lrunway'));c.lineWidth=18;if(areaP.get('ltaxiway'))c.stroke(areaP.get('ltaxiway'))}
  if(areaP.get('lrail')){c.strokeStyle=S.rail;c.lineWidth=1.4/z;c.stroke(areaP.get('lrail'))}
  const V=this.vis(),cls=z<.075?[3,2,6,1,0]:z<.13?[4,3,2,6,1,0]:[5,4,3,2,6,1,0];
  const wd=k=>B.clamp(W[k][0]*Math.pow(z,.62)*2.5,k>3?.7:W[k][1]*.62,W[k][0]*2.6);
  if(z>.1)for(const k of cls){c.strokeStyle=S.edge[k];c.lineWidth=(wd(k)+1.6)/z;for(const t of V){const p=tilePaths(t)[k];p&&c.stroke(p)}}
  for(const k of cls){c.strokeStyle=z<=.13&&k>3?S.edge[k]:S.road[k];c.lineWidth=wd(k)/z;for(const t of V){const p=tilePaths(t)[k];p&&c.stroke(p)}}
  if(this.style==='google'&&areaP.get('lmetro')){c.strokeStyle=S.metro;c.lineWidth=1.5/z;c.setLineDash([5/z,4/z]);c.stroke(areaP.get('lmetro'));c.setLineDash([])}
  if(this.traffic)for(const t of V)for(const i of t.e){const e=E[i];if(e[2]>3&&e[2]<6||z<.09&&e[2]>2)continue;const s=slow(i);c.strokeStyle=traffic.blocked.has(i)?'#7a1510':s<1.35?'#12d07a':s<1.7?'#ffc93d':s<2.1?'#f0533c':'#a8261d';c.lineWidth=Math.max(2.2,wd(e[2])*.42)/z;c.beginPath();pts(e).forEach((p,k)=>k?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke()}
  for(const l of this.layers)if(l.under){c.save();l.under(c,this,z);c.restore()}
  c.setTransform(d,0,0,d,0,0);this.boxes=[];if(this.block)this.boxes.push(...this.block());this.labels(c,V,S);
  for(const l of this.layers)if(l.over){c.save();l.over(c,this);c.restore()}}
 free(x,y,w,h){for(const b of this.boxes)if(x<b[2]&&x+w>b[0]&&y<b[3]&&y+h>b[1])return false;this.boxes.push([x-3,y-3,x+w+3,y+h+3]);return true}
 labels(c,V,S){const z=this.z,F=this.font;c.textBaseline='middle';c.lineJoin='round';this.hit=[];
  const txt=(t,x,y,col,f,al='center')=>{c.font=f;c.textAlign=al;c.strokeStyle='#ffffffe6';c.lineWidth=3.2;c.strokeText(t,x,y);c.fillStyle=col;c.fillText(t,x,y)};
  if(this.style==='google'&&this.z<.5){const p=this.to(12650,4300);txt('Bay of Bengal',p[0],p[1],'#2f8fae','italic 500 15px '+F)}
  for(const p of D.pois){const k=p[0];if(k!=='place'&&!(k==='hood'&&z>.3))continue;const[x,y]=this.to(p[2],p[3]);if(x<-60||y<-20||x>this.w+60||y>this.h+20)continue;const big=k==='place',f=`${big?600:500} ${big?B.clamp(11+z*9,11,15):12}px ${F}`;c.font=f;const w=c.measureText(p[1]).width;if(this.free(x-w/2-6,y-9,w+12,18))txt(p[1],x,y,S.place,f)}
  if(this.poi&&z>.1)for(const p of D.pois){const k=p[0];if(!PIM[k])continue;const st=k==='station'||k==='mall'||k==='museum'||k==='attraction';if(!st&&z<(k==='hospital'||k==='cinema'||k==='hotel'?.24:.36))continue;if(!st&&z<.7&&B.hash(p[1])>z*1.35)continue;const[x,y]=this.to(p[2],p[3]);if(x<-20||y<-20||x>this.w+20||y>this.h+20)continue;const f=`500 12px ${F}`;c.font=f;let t=p[1].length>24?p[1].slice(0,23)+'…':p[1];const w=c.measureText(t).width;if(!this.free(x-10,y-10,w+30,20))continue;c.drawImage(PIM[k],x-10,y-10,20,20);txt(t,x+13,y+.5,this.style==='uber'?'#6a6d71':POI[k][0],f,'left');this.hit.push([x-12,y-12,x+w+16,y+12,p])}
  if(z<.1)return;const zb=Math.round(Math.log2(z)*2),L=this.lab[zb]||(this.lab[zb]=new Map());const zz=2**(zb/2);
  for(const t of V){let q=L.get(t);if(!q){q=[];const by=new Map(),mc=z>.45?5:z>.22?4:z>.13?3:2;for(const i of t.e){const e=E[i];if(e[2]>mc&&e[2]!==6)continue;const n=D.names[e[3]];if(!n||n.length>30)continue;(by.get(n)||by.set(n,{p:[],c:e[2]}).get(n)).p.push(...pts(e))}
   for(const[n,g]of by){mctx.font='500 11.5px '+F;const w=mctx.measureText(n).width,r=(w/2+4)/zz,k=Math.max(1,g.p.length>>4);let best;for(let a=0;a<g.p.length;a+=k){const[ax,ay]=g.p[a],nr=g.p.filter(v=>Math.hypot(v[0]-ax,v[1]-ay)<r);if(nr.length<3)continue;let mx=0,my=0;nr.forEach(v=>{mx+=v[0];my+=v[1]});mx/=nr.length;my/=nr.length;let xx=0,yy=0,xy=0;nr.forEach(v=>{const i=v[0]-mx,j=v[1]-my;xx+=i*i;yy+=j*j;xy+=i*j});const an=.5*Math.atan2(2*xy,xx-yy),sx=Math.cos(an),sy=Math.sin(an);let e=0,lo=0,hi=0;nr.forEach(v=>{const i=v[0]-mx,j=v[1]-my,u=i*sx+j*sy;lo=Math.min(lo,u);hi=Math.max(hi,u);e=Math.max(e,Math.abs(-i*sy+j*sx))});if(e*zz<4.5&&(hi-lo)*zz>w*.62){const s=e*zz-(hi-lo)*zz*.02;if(!best||s<best.s)best={s,n,x:mx,y:my,a:an,w,c:g.c}}}best&&q.push(best)}q.sort((a,b)=>a.c-b.c);L.set(t,q)}
   for(const l of q){const[x,y]=this.to(l.x,l.y),ex=Math.abs(Math.cos(l.a))*l.w/2+5,ey=Math.abs(Math.sin(l.a))*l.w/2+7;if(x<-40||y<-20||x>this.w+40||y>this.h+20||!this.free(x-ex,y-ey,ex*2,ey*2))continue;c.save();c.translate(x,y);let a=l.a;if(a>Math.PI/2)a-=Math.PI;if(a<-Math.PI/2)a+=Math.PI;c.rotate(a);txt(l.n,0,0,S.label,'500 11.5px '+F);c.restore()}}}
}
const line=(c,p)=>{c.beginPath();p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]))};
window.MAP={D,E,N,nx,ny,pts,out,nearest,route,alternatives:(s,t,o)=>alternatives(s,t,o),steps,along,traffic,secs,slow,jam,SPEED,MapView,line,POI,
 poi:(re,k)=>D.pois.find(p=>re.test(p[1])&&(!k||p[0]===k))};
})();
