/* Polymorphism. The app asks every ride the same question, fare(km, minutes), and each class answers in its own way. */
(function(){
const{$,$$,esc,ic,inr,co,clamp}=B;
B.scale=1;
/* class, name in the app, drawing, seats, lines of fare(), the same sum in JavaScript, the sum with numbers in it, one line about it */
const R=[
 ['Auto','Auto','auto',3,['extra = max(0, km - 1.5)','return 35 + 18 * extra'],(k,m)=>35+18*Math.max(0,k-1.5),(k,m)=>`35 + 18 × ${f1(Math.max(0,k-1.5))}`,'The first 1.5 km are in the base. Time is free'],
 ['UberGo','Uber Go','go',4,['return 52 + 12.5 * km + 1.5 * minutes'],(k,m)=>52+12.5*k+1.5*m,(k,m)=>`52 + 12.5 × ${k} + 1.5 × ${m}`,'A base, the distance and the time'],
 ['Moto','Moto','moto',1,['return 18 + 6.5 * km'],(k,m)=>18+6.5*k,(k,m)=>`18 + 6.5 × ${k}`,'Slips through traffic, so time is free'],
 ['Premier','Premier','sedan',4,['return super().fare(km, minutes) * 1.4'],(k,m)=>(52+12.5*k+1.5*m)*1.4,(k,m)=>`${pr(52+12.5*k+1.5*m)} × 1.4`,'Asks Uber Go for its fare, then adds 40 percent'],
 ['UberXL','Uber XL','xl',6,['return max(250, 20 * km + 2.4 * minutes)'],(k,m)=>Math.max(250,20*k+2.4*m),(k,m)=>`max(250, 20 × ${k} + 2.4 × ${m})`,'Never less than 250'],
 ['UberGreen','Uber Green','go',4,['return 40 + 11 * km'],(k,m)=>40+11*k,(k,m)=>`40 + 11 × ${k}`,'Electric. A new class, and nothing else changed']];
const f1=x=>+x.toFixed(1),pr=x=>+x.toFixed(2);
/* round the way Python does: a half goes to the even number */
const rnd=x=>{x=+x.toFixed(9);return Math.abs(x%1)===.5?2*Math.round(x/2):Math.round(x)};
const PARENT=[(k,m)=>50+14*k,(k)=>`50 + 14 × ${k}`];
const par=c=>c==='Premier'?'UberGo':'Ride';
const code=(on,o={})=>`class Ride:
    def fare(self, km, minutes):
        return 50 + 14 * km

${on.map(i=>`class ${R[i][0]}(${par(R[i][0])}):\n${o.bare&&R[i][0]==='Moto'?'    pass':`    def fare(self, km, minutes):\n${R[i][4].map(l=>'        '+l).join('\n')}`}`).join('\n\n')}

rides = [${on.map(i=>R[i][0]+'()').join(', ')}]

for ride in rides:
    print(type(ride).__name__, round(ride.fare(${o.k}, ${o.m})))`;
B.RIDES={R,rnd,PARENT,code};/* the test script checks every fare against Python */

const PLACES=[['Marina Lighthouse',/Marina Lighthouse/,'Kamarajar Salai, Mylapore','camera'],['Chennai Central',/Central Metro/,'Park Town','train-front'],['Guindy Office Park',/^Guindy$/,'Guindy Industrial Estate','briefcase'],['Elliot’s Beach',/^Besant Nagar$/,'Besant Nagar','camera'],['Chepauk Stadium',/^Chepauk$/,'Wallajah Road, Triplicane','star'],['Egmore Station',/Chennai Egmore/,'Gandhi Irwin Road, Egmore','train-front'],['Koyambedu Bus Terminus',/CMBT|Koyambedu/,'Jawaharlal Nehru Road','bus'],['Taramani IT Corridor',/^Taramani$/,'Rajiv Gandhi Salai, Taramani','building-2'],['Anna Nagar Roundtana',/^Anna Nagar$/,'2nd Avenue, Anna Nagar','map-pin'],['Adyar Depot',/^Adyar$/,'Lattice Bridge Road, Adyar','map-pin'],['Velachery Mall Road',/^Velachery/,'Velachery','shopping-bag'],['Kapaleeshwarar Temple',/^Mylapore$/,'Sannadhi Street, Mylapore','landmark'],['Thiruvanmiyur Beach',/^Thiruvanmiyur$/,'East Coast Road','camera'],['George Town Market',/^George Town$/,'Near Broadway','shopping-cart']];
const CARDS=[['marina-beach','Sunset at Marina this Saturday','Marina Lighthouse','#7a3b12'],['cricket','Going to the match?','Chepauk Stadium','#123f2a'],['chennai-metro','Catching a train? Book early','Chennai Central','#14324f']];
const NAMES='Karthik R,Suresh K,Imran S,Joseph P,Anbu V,Vignesh M'.split(','),CAR={go:'White WagonR',sedan:'Grey Dzire',xl:'White Ertiga',auto:'Yellow auto',moto:'Hero Splendor'};

LAB.polymorphism={name:'Polymorphism',html:()=>`${B.lead('Polymorphism','Pick a place on the phone. Uber asks every ride for its fare with the same line of code, and each one works it out in its own way.',[['What it is','One name, many behaviours. Poly means many and morph means form.'],['How it is written',`Each class has its own ${co('def fare(self, km, minutes):')}. The caller only writes ${co('ride.fare(km, minutes)',{obj:['ride']})}.`],['Why it helps','No long chain of if and elif. A new kind of ride is one new class, and the loop never changes.']])}
${B.bench(B.phone('<canvas id="um" aria-label="Map of Chennai"></canvas><div class="u-ui" id="uu"></div>','ub','uapp'))}
${B.sec('The same idea in four shapes','All four are polymorphism. The first is the one you just used.',`<div class="kinds k2"><div><h3>Overriding</h3><p>The child writes a method the parent already has. Python uses the child's.</p>${B.src(`class Ride:\n    def seats(self):\n        return 4\n\nclass Moto(Ride):\n    def seats(self):\n        return 1\n\nprint(Ride().seats(), Moto().seats())`,{copy:0})}<div class="out0">4 1</div></div>
<div><h3>Duck typing</h3><p>No shared parent needed. If it has the method, it works.</p>${B.src(`class Car:\n    def move(self):\n        return "drives"\n\nclass Boat:\n    def move(self):\n        return "sails"\n\nfor thing in [Car(), Boat()]:\n    print(thing.move())`,{copy:0})}<div class="out0">drives\nsails</div></div>
<div><h3>Operator overloading</h3><p>You decide what + means for your own objects, with __add__.</p>${B.src(`class Bill:\n    def __init__(self, amount):\n        self.amount = amount\n\n    def __add__(self, other):\n        return Bill(self.amount + other.amount)\n\ntrip = Bill(240) + Bill(95)\nprint(trip.amount)`,{copy:0})}<div class="out0">335</div></div>
<div><h3>Built-in functions</h3><p>len() asks each object for its length. Give yours a __len__ and it works too.</p>${B.src(`class Playlist:\n    def __len__(self):\n        return 12\n\nprint(len("Uber"), len([5, 9]), len(Playlist()))`,{copy:0})}<div class="out0">4 2 12</div></div></div>`)}
${B.run('Run it yourself','Write a class for a ride of your own, add it to the list, and leave the loop alone.','polymorphism',`class Ride:
    def fare(self, km, minutes):
        return 50 + 14 * km

class Auto(Ride):
    def fare(self, km, minutes):
        extra = max(0, km - 1.5)
        return 35 + 18 * extra

class UberGo(Ride):
    def fare(self, km, minutes):
        return 52 + 12.5 * km + 1.5 * minutes

class Moto(Ride):
    def fare(self, km, minutes):
        return 18 + 6.5 * km

rides = [Auto(), UberGo(), Moto()]

for ride in rides:
    print(type(ride).__name__, round(ride.fare(8, 25)))

cheapest = min(rides, key=lambda ride: ride.fare(8, 25))
print("Cheapest:", type(cheapest).__name__)`)}
${B.sec('Python has no method overloading','In Java you can write fare() twice with different brackets. In Python the second one replaces the first. Use a default value instead.',`<div class="kinds k2"><div><h3>The second one wins</h3>${B.src(`class Ride:\n    def fare(self, km):\n        return 14 * km\n\n    def fare(self, km, minutes):\n        return 14 * km + minutes\n\nRide().fare(5)`,{copy:0})}<div class="out0">TypeError: Ride.fare() missing 1 required positional argument: 'minutes'</div></div><div><h3>Use a default value</h3>${B.src(`class Ride:\n    def fare(self, km, minutes=0):\n        return 14 * km + minutes\n\nprint(Ride().fare(5))\nprint(Ride().fare(5, 12))`,{copy:0})}<div class="out0">70\n82</div></div></div>`)}
${B.uses('Where you will meet it',[['scikit-learn','Every model has fit() and predict(). Swap a decision tree for a random forest and the rest of your code stays the same.'],['Payments','The shop calls pay(). UPI, a card and a wallet each do it their own way.'],['Printing',`${co('print(x)')} works on anything, because every object can answer __str__.`]])}
${B.quizBox('polymorphism',[
 {ask:'What does this print?',code:`class Ride:\n    def fare(self):\n        return 50\n\nclass Moto(Ride):\n    def fare(self):\n        return 20\n\nfor r in [Ride(), Moto()]:\n    print(r.fare())`,opts:['50\n20','50\n50','20\n20','Error'],why:'The same call, r.fare(), runs a different method for each object.'},
 {ask:'What does this print?',code:`class Ride:\n    def fare(self):\n        return 50\n\nclass Auto(Ride):\n    pass\n\nprint(Auto().fare())`,opts:['50','0','None','Error'],why:'Auto did not override fare, so it uses the one it inherited.'},
 {ask:'What does this print?',code:`class Dog:\n    def talk(self):\n        return "Woof"\n\nclass Cat:\n    def talk(self):\n        return "Meow"\n\nprint([a.talk() for a in (Cat(), Dog())])`,opts:["['Meow', 'Woof']","['Woof', 'Meow']",'Error, they share no parent',"['Meow', 'Meow']"],why:'This is duck typing. Python only checks that each object has talk().'},
 {ask:'What does this print?',code:`class Bill:\n    def __init__(self, n):\n        self.n = n\n\n    def __add__(self, other):\n        return self.n + other.n\n\nprint(Bill(30) + Bill(12))`,opts:['42','3012','Bill(42)','Error'],why:'The + calls __add__, and that returns 30 + 12.'},
 {ask:'You add a Bus class with its own fare(). What must change in the loop?',words:1,opts:['Nothing','Add an elif for Bus','Rename fare to bus_fare','Write a second loop'],why:'The loop only says ride.fare(...). Put a Bus in the list and it works.'}])}`,
run(el){const w=$('#w',el),phone=$('#uapp',el),ui=$('#uu',el),cv=$('#um',el);let dead=false,map=null,M=null,HOME=null,F=[],raf=0,tr=null,tm=[],PL=[];
 const S={v:'rides',to:null,k:6.4,m:24,pick:1,on:[0,1,2,3,4],bare:false,got:{},rt:null,car:null};
 const fare=i=>S.bare&&R[i][0]==='Moto'?PARENT[0](S.k,S.m):R[i][5](S.k,S.m),sumt=i=>S.bare&&R[i][0]==='Moto'?PARENT[1](S.k):R[i][6](S.k,S.m),later=(f,t)=>{const x=setTimeout(()=>dead||f(),t);tm.push(x);return x};
 const O={cls:['Ride',...R.map(r=>r[0])],obj:['ride']};
 /* ---- phone ---- */
 const dst=p=>`<button class="u-d" data-to="${esc(p.name)}"><i>${ic(p.icon)}</i><span><b>${esc(p.name)}</b><small>${esc(p.sub)}</small></span></button>`;
 const at=m=>new Date(Date.now()+m*6e4).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});
 const row=i=>{const r=R[i],on=S.pick===i;return`<button class="u-r ${on?'u-on':''}" data-r="${i}" aria-pressed="${on}">${VEH[r[2]]}<span><b>${r[1]}<small>${ic('user','fill')}${r[3]}</small></b><p>${at(3+i*2+S.m)} &nbsp; ${3+i*2} min away</p></span><em>${S.got[i]===undefined?'<u></u>':inr(S.got[i])}</em></button>`};
 const VIEW={
  home:()=>`<div class="u-pg scr"><div class="u-tabs"><b>${VEH.go}Rides</b><button data-t="Reserve is not part of this lesson">${ic('calendar-clock')}Reserve</button></div><button class="u-wh" data-v="plan">${ic('search')}<span>Where to?</span><i>${ic('clock')}Now</i></button>${PL.slice(0,3).map(dst).join('')}<h4>Suggestions</h4><div class="u-sv">${[1,0,2,4].map(i=>`<button data-sv="${i}">${VEH[R[i][2]]}${R[i][1].replace('Uber ','')}</button>`).join('')}</div><h4>Plan your next trip</h4><div class="u-hs">${CARDS.map(([p,t,d,c])=>`<button data-to="${esc(d)}" style="background:${c}"><img src="assets/img/p/${p}.webp" alt=""><b>${t}</b><i>Ride now</i></button>`).join('')}</div></div>`,
  plan:()=>`<div class="u-pg scr"><header class="u-ph"><button data-v="home" aria-label="Back">${ic('arrow-left')}</button>Plan your ride</header><div class="u-in"><label><input value="Venkatanarayana Road, T. Nagar" aria-label="Pickup" readonly></label><label><input id="uto" placeholder="Where to?" aria-label="Where to" autocomplete="off"></label></div><div id="upl">${PL.map(dst).join('')}</div></div>`,
  rides:()=>`<button class="u-bk" data-v="plan" aria-label="Back">${ic('arrow-left')}</button><button class="u-tp" data-v="plan"><i></i><span>${esc(S.to?.name||'')}</span><small>${S.k} km, ${S.m} min</small></button><div class="u-sh"><h4>Choose a trip</h4><div class="u-rs scr">${S.on.map(row).join('')}</div><div class="u-py"><span><img src="assets/logos/upi.svg" alt="UPI">UPI</span>${ic('chevron-right')}</div><button class="u-go" data-book ${S.got[S.pick]===undefined?'disabled':''}>Choose ${R[S.pick][1]}</button></div>`,
  trip:()=>`<div class="u-sh"><div class="u-hd"><h4>Heading to ${esc(S.to.name)}</h4><i id="ueta"><b>${S.m}</b>min</i></div><div class="u-dr"><span>${NAMES[S.pick][0]}</span>${VEH[R[S.pick][2]]}<div><b>TN 09 BK 4${S.pick}17</b><p>${CAR[R[S.pick][2]]}</p><p>${NAMES[S.pick]}</p></div></div><button class="u-go u-2" data-end>Skip to the end</button></div>`,
  done:()=>`<div class="u-sh"><div class="u-dn"><h4>You’ve arrived</h4><p>${esc(S.to.name)}</p><strong>${inr(S.got[S.pick])}</strong><p>${R[S.pick][1]}, ${S.k} km, ${S.m} min. Paid with UPI.</p></div><button class="u-go" data-v="plan">Book another</button></div>`};
 const draw=()=>{const s=$('.u-rs',ui)?.scrollTop||0;ui.innerHTML=VIEW[S.v]();if($('.u-rs',ui))$('.u-rs',ui).scrollTop=s;ui.className='u-ui u-'+S.v;cv.style.visibility=S.v==='home'||S.v==='plan'?'hidden':'visible'};
 const go=v=>{S.v=v;draw();if(v==='plan')$('#uto',ui).focus({preventScroll:true});if(v==='rides')fit()};
 const fit=()=>{if(!map||!S.rt)return;map.pad=[110,0,(($('.u-sh',ui)?.offsetHeight)||430)-10,0];map.fitPts(S.rt.line,B.quiet()?1:700,34)};
 const line=(c,m)=>{if(!S.rt)return;const p=S.rt.line.map(q=>m.to(q[0],q[1]));c.lineJoin=c.lineCap='round';c.strokeStyle='#000';c.lineWidth=5;M.line(c,p);c.stroke();const a=p[0],b=p.at(-1);c.fillStyle='#000';c.beginPath();c.arc(a[0],a[1],8,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(a[0],a[1],3.2,0,7);c.fill();c.fillStyle='#000';c.fillRect(b[0]-8,b[1]-8,16,16);c.fillStyle='#fff';c.fillRect(b[0]-3,b[1]-3,6,6)};
 const next=d=>{const o=M.out[d.n].filter(e=>e[0]!==d.p),c=o.length?o:M.out[d.n];if(!c.length)return;const[t,e,rev]=c[Math.floor(Math.random()*c.length)];let p=M.pts(M.E[e]);if(rev)p=p.slice().reverse();d.s=M.along(p);d.f=0;d.p=d.n;d.n=t};
 let lt=0;const tick=t=>{if(dead)return;raf=requestAnimationFrame(tick);const dt=Math.min(.1,(t-lt)/1000);lt=t;if(S.v==='home'||S.v==='plan'||document.hidden)return;if(!B.quiet())for(const d of F){if(!d.s||d.f>=1)next(d);if(!d.s)continue;d.f+=dt*15/d.s.len;const q=d.s.at(Math.min(1,d.f));d.x=q.x;d.y=q.y;d.a=q.a}
  if(S.v==='trip'&&S.car){S.car.f=Math.min(1,S.car.f+dt/9);const q=S.car.s.at(S.car.f);Object.assign(S.car,{x:q.x,y:q.y,a:q.a});const e=$('#ueta b',ui);if(e)e.textContent=Math.max(1,Math.ceil(S.m*(1-S.car.f)));if(S.car.f>=1){S.car=null;end()}}
  map.draw()};
 const end=()=>{S.car=null;S.v='done';draw();fit();head('You arrived. The receipt used the same call',`${R[S.pick][0]}().fare(${S.k}, ${S.m})`,{ret:rnd(fare(S.pick))})};
 /* ---- panel ---- */
 const head=(say,l,o={})=>$('#ev',w).innerHTML=B.now(say,l,{...O,...o});
 w.innerHTML=`<div id="ev"></div><h3>One call, a different answer from each</h3><div class="pol" id="ls"></div><div class="hand"><label><span>Distance <b id="kv"></b></span><input type="range" id="kr" min="1" max="30" step="0.1"></label><label><span>Time <b id="mv"></b></span><input type="range" id="mr" min="3" max="90" step="1"></label></div>
<div id="tr" class="rev"></div><h3>Change the classes, not the loop</h3><div class="two0"><label class="sw0"><input type="checkbox" id="gr"><span><b>Add Uber Green</b><small>A new class. The loop stays as it is.</small></span></label><label class="sw0"><input type="checkbox" id="br"><span><b>Take fare() out of Moto</b><small>It falls back to the fare in Ride.</small></span></label></div>`;
 const opt=()=>({k:S.k,m:S.m,bare:S.bare});
 tr=B.tracer($('#tr',w),code(S.on,opt()),{cls:O.cls,obj:['ride'],idle:'Pick a place, or press a ride above.'});
 const list=hot=>{$('#ls',w).innerHTML=S.on.map(i=>{const r=R[i],b=S.bare&&r[0]==='Moto';return`<button data-r="${i}" aria-pressed="${S.pick===i}" class="${hot===i?'hot':''}">${VEH[r[2]]}<span><code>${B.hl(r[0],O)}</code><small>${sumt(i)}</small></span>${S.got[i]===undefined?'<i class="wt"></i>':B.ret(S.got[i])}<em>${b?'No fare() of its own, so the one in Ride runs':r[7]}</em></button>`}).join('');$('#kv',w).textContent=S.k+' km';$('#mv',w).textContent=S.m+' min';$('#kr',w).value=S.k;$('#mr',w).value=S.m};
 const L=()=>code(S.on,opt()).split('\n'),nof=(i)=>{const l=L(),a=l.findIndex(x=>x.startsWith(`class ${R[i][0]}(`));if(S.bare&&R[i][0]==='Moto')return[1,2,3];return[a+1,a+2,...R[i][4].map((_,j)=>a+3+j)]};
 const step=(i,first)=>({n:[...(first===2?[]:[L().length]),...nof(i)],say:S.bare&&R[i][0]==='Moto'?`ride is a ${co('Moto',O)}. It has no fare(), so Python goes up to ${co('Ride',O)}: ${B.ret(S.got0[i])}`:`ride is ${/^[AU]/.test(R[i][0])&&R[i][0][0]==='A'?'an':'a'} ${co(R[i][0],O)}, so its own fare() runs: ${B.ret(S.got0[i])}`,f(){S.got[i]=S.got0[i];paint(i)}});
 const paint=hot=>{list(hot);if(S.v==='rides'){$$('.u-r',ui).forEach(b=>{const i=+b.dataset.r;$('em',b).innerHTML=S.got[i]===undefined?'<u></u>':inr(S.got[i])});const b=$('[data-book]',ui);if(b){b.disabled=S.got[S.pick]===undefined;b.textContent='Choose '+R[S.pick][1]}}};
 /* ask every ride for its fare, one after another */
 const loop=()=>{S.got={};S.got0=Object.fromEntries(S.on.map(i=>[i,rnd(fare(i))]));tr.set(code(S.on,opt()));head(`${S.to.name}, ${S.k} km and about ${S.m} minutes away`,`ride.fare(${S.k}, ${S.m})`);if(S.v==='rides')draw();paint();tr.play(S.on.map(i=>step(i)))};
 /* the same, all at once: used while a slider moves */
 const quick=()=>{tr.stop();S.got0=Object.fromEntries(S.on.map(i=>[i,rnd(fare(i))]));S.got={...S.got0};tr.set(code(S.on,opt()));tr.play([step(S.pick)],{at:0});head('You changed the trip by hand',`ride.fare(${S.k}, ${S.m})`);const t=$('.u-tp small',ui);if(t)t.textContent=`${S.k} km, ${S.m} min`;paint()};
 const pick=i=>{S.pick=i;$$('.u-r',ui).forEach(b=>{const on=+b.dataset.r===i;b.classList.toggle('u-on',on);b.setAttribute('aria-pressed',on)});if(!S.got0)return;S.got={...S.got0};tr.stop();tr.play([step(i)],{at:0});head(`You picked ${R[i][1]}`,`${R[i][0]}().fare(${S.k}, ${S.m})`,{ret:S.got0[i],ic:'mouse-pointer-2'});paint(i);$(`.u-r[data-r="${i}"]`,ui)?.scrollIntoView({block:'nearest'})};
 const to=n=>{const p=PL.find(x=>x.name===n);if(!p)return;S.to=p;S.rt=M.route(M.nearest(HOME.x,HOME.y,4),M.nearest(p.x,p.y,4));S.k=Math.max(1,f1(S.rt.len/1000));S.m=clamp(Math.round(S.rt.time/60),3,90);S.v='rides';loop();fit()};
 phone.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!map)return;const D=b.dataset;if(D.t)B.toast(phone,D.t);if(D.to)to(D.to);if(D.v){if(D.v!=='home'&&D.v!=='plan')return;go(D.v)}if(D.sv!==undefined){S.pick=+D.sv;go('plan')}if(D.r!==undefined){pick(+D.r);$(`.u-r[data-r="${D.r}"]`,ui)?.focus({preventScroll:true})}
  if('book'in D){S.v='trip';S.car={s:M.along(S.rt.line),f:0,x:HOME.x,y:HOME.y,a:0};draw();fit();head('You booked it',`${R[S.pick][0]}().fare(${S.k}, ${S.m})`,{ret:S.got0[S.pick]})}if('end'in D)end()});
 phone.addEventListener('input',e=>{if(e.target.id!=='uto')return;const q=e.target.value.trim().toLowerCase(),l=PL.filter(p=>(p.name+' '+p.sub).toLowerCase().includes(q));$('#upl',ui).innerHTML=l.map(dst).join('')||'<p class="u-no">No places match. Try beach or station.</p>'});
 w.addEventListener('click',e=>{const b=e.target.closest('.pol [data-r]');if(!b||!map)return;if(S.v!=='rides'){S.v='rides';draw();fit()}pick(+b.dataset.r);$(`.pol [data-r="${b.dataset.r}"]`,w).focus({preventScroll:true})});
 w.addEventListener('input',e=>{if(!map)return;if(e.target.id==='kr')S.k=f1(+e.target.value);else if(e.target.id==='mr')S.m=+e.target.value;else return;quick()});
 w.addEventListener('change',e=>{if(!map)return;if(e.target.id==='gr'){S.on=e.target.checked?[...S.on,5]:S.on.filter(i=>i!==5);if(S.pick===5)S.pick=1}else if(e.target.id==='br')S.bare=e.target.checked;else return;if(S.v!=='rides'){S.v='rides';draw();fit()}quick();draw();paint();const i=e.target.id==='gr'?(e.target.checked?5:1):2;pick(i);head(e.target.id==='gr'?(e.target.checked?'One new class and one more object in the list':'Uber Green is gone, and the loop still works'):S.bare?'Moto no longer has a fare() of its own':'Moto overrides fare() again',e.target.id==='gr'&&e.target.checked?'rides.append(UberGreen())':`Moto().fare(${S.k}, ${S.m})`,{...(e.target.id==='gr'?{}:{ret:S.got0[2]})})});
 list();
 B.load('assets/map/chennai.js').then(()=>B.load('js/map.js')).then(()=>{if(dead)return;M=window.MAP;M.traffic.hour=11;/* the same hour every time, so the class sees the same minutes */
  const poi=re=>{const p=M.poi(re);return p&&{x:p[2],y:p[3]}};HOME=poi(/^T\. Nagar$/);PL=PLACES.map(([name,re,sub,icon])=>({name,sub,icon,...poi(re)})).filter(p=>p.x);
  F=Array.from({length:26},(_,i)=>{let n=-1;for(let t=0;t<40&&(n<0||!M.out[n].length);t++)n=M.nearest(HOME.x+(Math.random()-.4)*7000,HOME.y+(Math.random()-.5)*6500,3);return{n,p:-1,x:M.nx(n),y:M.ny(n),a:Math.random()*6,k:['car','car','auto','moto'][i%4]}});
  map=new M.MapView(cv,{x:HOME.x,y:HOME.y,z:.12,style:'uber',poi:false,font:'Inter',layers:[{over:(c,m)=>{line(c,m);if(S.v!=='trip')F.forEach(d=>VEH.top(c,...m.to(d.x,d.y),d.a,.62,'#fff',d.k));if(S.car)VEH.top(c,...m.to(S.car.x,S.car.y),S.car.a,1,'#fff',R[S.pick][2]==='auto'?'auto':R[S.pick][2]==='moto'?'moto':'car')}}]});
  to('Marina Lighthouse');raf=requestAnimationFrame(tick)},()=>w.innerHTML=B.offline);
 return()=>{dead=true;tr?.stop();cancelAnimationFrame(raf);tm.forEach(clearTimeout)}}};
})();
