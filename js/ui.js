/* Shared helpers and the page switcher. Each lesson file adds itself to LAB. */
(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const ic=(n,c='')=>`<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true">${(window.ICONS||{})[n]||''}</svg>`;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t;
const hash=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return((h>>>0)%100000)/100000};
const quiet=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const inr=(x,d=2)=>(x<0?'−':'')+'₹'+Math.abs(x).toLocaleString('en-IN',{maximumFractionDigits:d,minimumFractionDigits:d&&Math.abs(x%1)>1e-9?d:0});
const nf=n=>n>=1e5?Math.round(n/1e3)+'K':n>=1e4?(n/1e3).toFixed(1)+'K':n.toLocaleString('en-IN');

/* data and scripts that only some pages need. A small local server can drop a file when a page asks for many at once, so ask again before giving up */
const got=Object.create(null),again=async(f,n=4)=>{for(let i=1;;i++)try{return await f()}catch(e){if(i>=n)throw e;await new Promise(r=>setTimeout(r,200*i))}},
 load=src=>got[src]||(got[src]=again(()=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>{s.remove();no(Error(src))};document.head.append(s)})).catch(e=>{delete got[src];throw e}));
const offline=`<p class="off">These files could not be loaded. If you opened the page by double-clicking it, start it with <b>python3 -m http.server</b> instead, as the README shows.</p>`;

/* Object.create(null) because lesson names such as "constructor" exist on every ordinary object */
const LAB=Object.create(null);
/* five apps, each with its lessons in the order they should be taken */
const APPS=[{id:'instagram',name:'Instagram',l:[['class','Class and objects'],['attributes','Attributes'],['methods','Methods']]},
 {id:'amazon',name:'Amazon',l:[['init','Constructor']]},
 {id:'netflix',name:'Netflix',l:[['inheritance','Inheritance']]},
 {id:'uber',name:'Uber',l:[['polymorphism','Polymorphism']]},
 {id:'bank',name:'Axis Bank',l:[['encapsulation','Encapsulation'],['abstraction','Abstraction']]}];
const LIST=[...APPS.flatMap(a=>a.l),['practice','Practice']];
const NEXT=Object.assign(Object.create(null),{class:'Attributes: what an object remembers',attributes:'Methods: what an object can do',methods:'Constructor: filling an object the moment it is made',init:'Inheritance: a class that starts from another class',inheritance:'Polymorphism: one call, many answers',polymorphism:'Encapsulation: keep the important values locked',encapsulation:'Abstraction: one button, the steps hidden',abstraction:'Practice: build your own class'});
const OLD=Object.assign(Object.create(null),{instagram:'class',objects:'class',amazon:'init',constructor:'init',netflix:'inheritance',uber:'polymorphism',bank:'encapsulation'});
/* every lesson opens on its device. The app floats in a dark studio, and what you read sits in a panel on the right */
const tabs=(app,lab,c)=>`<nav class="${c} t${app.l.length}" aria-label="${app.name} lessons">${app.l.map(x=>`<a href="#${x[0]}" ${x[0]===lab?'aria-current="page"':''}>${x[1]}</a>`).join('')}</nav>`;
const studio=(el,app,lab)=>$$('.bench',el).forEach((b,i)=>{const box=(c,...k)=>{const d=document.createElement('div');d.className=c;d.append(...k);return d},work=$(':scope>.work',b),top=$('.lead',el),sec=b.closest('.sec,.on'),hd=sec.matches('.on')&&top?top.firstElementChild:$('.hd',sec);
 const sh=box('sh',...hd.childNodes),side=box('side',sh,work),is=$('.is',sh);if(is)side.append(box('sh facts',is));if(!i&&app&&app.l.length>1)side.insertAdjacentHTML('afterbegin',tabs(app,lab,'pick0'));
 b.replaceChildren(box('stg',box('flt',...b.children)),side);if(hd.parentNode===top)top.remove();sec.className='studio';sec.replaceChildren(b)});
let stop=null,first=true;
function go(){
 const raw=location.hash.slice(1);if(raw==='view')return;const id=OLD[raw]||raw,lab=LAB[id]?id:'home',app=APPS.find(a=>a.l.some(x=>x[0]===lab));
 stop?.();stop=null;/* a fresh box each time, so nothing the last page was listening for is left behind */
 const host=$('#view'),el=document.createElement('div');host.className='v-'+lab;host.replaceChildren(el);
 document.title=(lab==='home'?'':LAB[lab].name+' | ')+'Intuitive OOP';
 $$('#nav a').forEach(a=>a.dataset.app===(app?.id||lab)?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));
 {const n=$('#nav'),c=$('#nav [aria-current]');if(n&&c&&n.scrollWidth>n.clientWidth)n.scrollLeft+=c.getBoundingClientRect().left-n.getBoundingClientRect().left-16}
 el.innerHTML=(app&&app.l.length>1?tabs(app,lab,'les'):'')+LAB[lab].html();studio(el,app,lab);B.fit();
 if(NEXT[lab]){const n=LIST[LIST.findIndex(x=>x[0]===lab)+1];el.insertAdjacentHTML('beforeend',`<div class="wrap"><div class="next"><span>Next lesson</span><a href="#${n[0]}">${NEXT[lab]}</a></div></div>`)}
 scrollTo(0,0);if(!first)host.focus({preventScroll:true});first=false;B.tick();
 const off=[LAB[lab].run(el),B.plays(el)];stop=()=>off.forEach(f=>f?.())}
function start(){$('#nav').innerHTML=APPS.map(a=>`<a href="#${a.l[0][0]}" data-app="${a.id}">${B.app(a.id,24)}<span>${a.name}</span></a>`).join('')+`<a href="#practice" data-app="practice"><span>Practice</span></a>`;addEventListener('hashchange',go);
 document.addEventListener('click',e=>{const b=e.target.closest('[data-copy]');if(!b)return;const pre=$('pre',b.parentNode),t=pre.textContent;(navigator.clipboard?.writeText(t)||Promise.reject()).then(()=>b.textContent='Copied',()=>{const r=document.createRange();r.selectNodeContents(pre);getSelection().removeAllRanges();getSelection().addRange(r);b.textContent='Selected'});setTimeout(()=>b.textContent='Copy',1600)});go()}

/* the top of a lesson: its name, one plain sentence, then what it is, how it is written and where the app uses it */
const lead=(h,p,f)=>`<div class="lead"><div class="wrap"><h1>${h}</h1><p>${p}</p>${f?`<dl class="is">${f.map(([t,x])=>`<div><dt>${t}</dt><dd>${x}</dd></div>`).join('')}</dl>`:''}</div></div>`;
const bench=(dev,c='p')=>`<div class="on"><div class="wrap"><div class="bench ${c}">${dev}<div class="work" id="w"></div></div></div></div>`;
const sec=(h,p,body,c='')=>`<section class="sec ${c}"><div class="wrap"><div class="hd"><h2>${h}</h2>${p?`<p>${p}</p>`:''}</div>${body}</div></section>`;
const uses=(h,l)=>sec(h,'',`<div class="uses">${l.map(([t,x])=>`<div><h3>${t}</h3><p>${x}</p></div>`).join('')}</div>`);

/* questions with a few answers to choose from. Each is {ask, code, opts, why}: the first option is the right one, and they are shuffled on screen */
const QUIZ=Object.create(null);
const quizBox=(id,l)=>{QUIZ[id]=l;return`<section class="sec"><div class="wrap split"><div><h2>Check yourself</h2><p class="say">${l.length} questions. Read the code, decide what happens, then see why.</p></div><div class="quiz" data-q="${id}"></div></div></section>`};
const quiz=box=>{const l=QUIZ[box.dataset.q];let at=0,right=0,tries=0,q;
 const ask=f=>{q=l[at];tries=0;const o=q.opts.map((t,i)=>[t,i]).sort((a,b)=>hash(at+a[0]+l.length)-hash(at+b[0]+l.length));
  box.innerHTML=`<p class="q-n">Question ${at+1} of ${l.length}</p><h3 tabindex="-1">${q.ask}</h3>${q.code?B.src(q.code):''}<div class="q-o">${o.map(([t,i])=>`<button data-o="${i}">${q.words?esc(t):`<code>${esc(t).replace(/\n/g,'<br>')}</code>`}</button>`).join('')}</div><div class="qa" role="status"></div>`;if(f)$('h3',box).focus({preventScroll:true})};
 box.onclick=e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.nx){if(b.dataset.nx==='again'){at=0;right=0}else at++;ask(1);return}
  if(b.dataset.o===undefined||b.disabled)return;const ok=b.dataset.o==='0';b.classList.add(ok?'yes':'no');b.disabled=true;
  if(!ok){tries++;$('.qa',box).innerHTML='<p>Not that one. Read the code again and try another.</p>';return}
  if(!tries)right++;$$('.q-o button',box).forEach(x=>x.disabled=true);const last=at===l.length-1;
  $('.qa',box).innerHTML=`<p><b>Correct.</b> ${q.why}</p>${last?`<p>You got ${right} of ${l.length} on the first try.</p>`:''}<button class="b1" data-nx="${last?'again':'next'}">${last?'Start again':'Next question'}</button>`;$('.qa button',box).focus({preventScroll:true})};
 ask()};
const seg=(l,cur,at='seg',label='')=>`<div class="seg" role="group" aria-label="${label}">${l.map(([id,w])=>`<button data-${at}="${id}" aria-pressed="${id===cur}">${w}</button>`).join('')}</div>`;
window.LAB=LAB;window.B={$,$$,ic,esc,clamp,lerp,hash,quiet,inr,nf,load,offline,start,lead,bench,sec,uses,quizBox,quiz,QUIZ,seg,APPS,LIST};
})();
