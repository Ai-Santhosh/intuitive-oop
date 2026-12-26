/* A working Instagram for the phone. Three lessons share it. Every post on the feed is one Post object, and the lesson is told about everything you do.
   on.see(i): the post in the middle of the screen changed. on.act(kind, i, x): you did something. on.tap(key, i): you tapped one part of a post */
(function(){
const{$,$$,ic,esc,hash,nf}=B;
const ME='kavya.in.madras',MEP='the-starry-night';
const FR=[['Anu','#c13584','anu.shuttles'],['Rahul','#4150f7','rahul_cuts'],['Divya','#0f7d58','divya.paws'],['Vikram','#b45309','vik.orbit'],['Priya','#7c3aed','priya.eats'],['Sanjay','#0e7490','sanjay.runs']];
const CMN=['nila.reads','karan_07','theotherdeepa','madhu.v','ek.minute','sam.on.film','tea.and.trains','jo.in.blr'];
const CMS=[['Where is this exactly?','Adding this to the list.','The light in this one.','Take me along next time.'],['Which place is this?','I can smell this photo.','Recipe please.','Is it very spicy?'],['Name please!','Boss of the house.','Look at those paws.','Mine does exactly this.'],['What a match that was.','Goosebumps.','Unreal control.','Training starts tomorrow. Promise.'],['The sound of this thing.','What a colour.','One day.','How many km on it?'],['Clean build.','Need the parts list.','Does it run on its own?','My weekend is gone.'],['How close were you?','What lens is this?','Nature wins again.','What a moment.'],['We are so small.','Wallpaper now.','Can I see it from Chennai?','More of these please.'],['How long did this take?','The detail is unreal.','Saving this one.','Do you teach?'],['First day first show, always.','Which film is this from?','Goosebumps every time.','Volume up, please.']];
/* the first posts are food, pets and places, so the lesson starts somewhere simple */
const FIRST=['masala-dosa','pug','marina-beach','cricket','milky-way','kolam','ferrari-f40','kitten','panipuri','taj-mahal','bengal-tiger','printed-circuit-board'];
const NAV=[['home','house','Home'],['explore','search','Search'],['new','square-plus','New post'],['me','','Your profile']];
const GAL=['marina-beach','indian-filter-coffee','golden-retriever','kolam','chennai-metro','biryani','auto-rickshaw','munnar','badminton','sundae','shore-temple','royal-enfield-bullet','moon','rangoli','beagle','nilgiri-mountain-railway','thali','aurora'];
const img=n=>/\.svg$/.test(n)?n:`assets/img/${n.includes('/')?n:'posts/'+n}.webp`,pic=n=>`<img src="${img(n)}" alt="">`;
const ball=f=>`<i class="i-fr" style="background:${f[1]}">${f[0][0]}</i>`;

B.igPhone=(id='igapp')=>B.phone('<div class="i-app" id="ig"></div>','igph',id);
B.igImg=img;
B.insta=async(phone,on={})=>{
 await B.load('data/posts.js');
 const app=$('.i-app',phone),scn=$('.scn',phone),AV=window.AVATARS,timers=[];let dead=false;
 const P=window.POSTS.map(([n,account,caption,v,title,place,more,vid,x={}],k)=>({n,account,caption,title,place:place||'',pics:[n,...more],k:v.indexOf(Math.max(...v)),person:n.includes('/'),pos:x.p,tall:x.p?!!x.t:hash(n+'t')<.5,age:1+Math.floor(hash(n+'h')*46),likes:Math.floor(900+hash(n+'l')**3*240000),com:Math.floor(14+hash(n+'c')**2*2400),shares:Math.floor(9+hash(n+'s')**2*5400),liked:false,saved:false,comments:[]}));
 const fol=new Set(window.FOLLOWING),seen=new Set();
 /* one order for the whole feed: never the same account twice close together, and the topics are mixed */
 const left=FIRST.map(n=>P.findIndex(p=>p.n===n)).filter(i=>i>=0),rest=P.map((_,i)=>i).filter(i=>!left.includes(i)).sort((a,b)=>hash(P[a].n+'q')-hash(P[b].n+'q'));
 const seq=left.slice();while(rest.length){const near=seq.slice(-7),t=seq.slice(-2).map(i=>P[i].k),odd=seq.length%2;let j=rest.findIndex(i=>!near.some(x=>P[x].account===P[i].account||P[x].title===P[i].title)&&!t.includes(P[i].k)&&P[i].person===!!odd);if(j<0)j=rest.findIndex(i=>!near.some(x=>P[x].title===P[i].title));seq.push(rest.splice(Math.max(0,j),1)[0])}
 const made=[],ig={P,made,ME,hide:false,view:'',sel:0};let feed=[],at=0,ptab='likes',find='',shot='';
 /* an object gets its name when it is first made: post_1, post_2 and so on */
 const make=i=>{if(!P[i].id){made.push(i);P[i].id=made.length}return i};
 ig.name=i=>'post_'+P[i].id;
 const take=n=>{const out=[];while(n--){const i=make(seq[at++%seq.length]);feed.push(i);out.push(i)}return out};
 const av=h=>h===ME?MEP:AV[h]||'moon',face=h=>`<img class="i-av" src="${img(av(h))}" alt="">`,hid=p=>p.hide??ig.hide;
 const pos=(q,k=0)=>q.pos?` style="object-position:${k?'50% 22%':q.pos}"`:'';
 const cn=q=>q.com+q.comments.length;
 const bar=q=>`<button class="i-l" data-do="like" data-a="likes" aria-pressed="${q.liked}" aria-label="Like ${esc(q.title)}">${ic('heart')}<span>${hid(q)?'':nf(q.likes)}</span></button><button data-do="comments" data-a="comments" aria-label="Comments on ${esc(q.title)}">${ic('message-circle')}<span>${nf(cn(q))}</span></button><button data-do="send" data-a="shares" aria-label="Send ${esc(q.title)} to a friend">${ic('send')}<span>${nf(q.shares)}</span></button><button class="i-sv" data-do="save" data-a="saved" aria-pressed="${q.saved}" aria-label="Save ${esc(q.title)}">${ic('bookmark')}</button>`;
 const inner=i=>{const q=P[i],many=q.pics.length>1;return`<header><button class="i-rg ${seen.has(q.account)?'i-old':''}" data-do="story" data-h="${esc(q.account)}" aria-label="Story by ${esc(q.account)}">${face(q.account)}</button><div><b data-a="account">${esc(q.account)}</b>${q.place?`<small data-a="place">${esc(q.place)}</small>`:'<small>Suggested for you</small>'}</div>${fol.has(q.account)||q.account===ME?'':`<button class="i-fo" data-do="follow" data-h="${esc(q.account)}">Follow</button>`}<button class="i-ib" data-do="more" aria-label="More options for ${esc(q.title)}">${ic('ellipsis')}</button></header>
<div class="i-pic ${q.tall?'i-t':''}" data-a="photo">${many?`<div class="i-car">${q.pics.map((n,k)=>`<img src="${img(n)}" alt="${esc(q.title)}"${pos(q,k)} loading="lazy" draggable="false">`).join('')}</div><u>1/${q.pics.length}</u>`:`<img src="${img(q.n)}" alt="${esc(q.title)}"${pos(q)} draggable="false">`}</div>${many?`<div class="i-dots">${q.pics.map((_,k)=>`<i class="${k?'':'i-on'}"></i>`).join('')}</div>`:''}
<div class="i-act">${bar(q)}</div><div class="i-cap">${hid(q)?`<p class="i-hl">Liked by <b>${CMN[i%8]}</b> and <b>others</b></p>`:''}<p data-a="caption"><b>${esc(q.account)}</b> ${esc(q.caption)}</p>${q.comments.slice(0,2).map(([w,t])=>`<p class="i-mc"><b>${esc(w)}</b> ${esc(t)}</p>`).join('')}<button data-do="comments">View all ${nf(cn(q))} comments</button><small>${q.age<24?q.age+' hours ago':Math.floor(q.age/24)+' day'+(q.age>=48?'s':'')+' ago'}</small></div>`};
 const post=i=>`<article class="i-post" data-i="${i}">${inner(i)}</article>`;
 const tray=()=>`<button data-go="new"><span class="i-me">${pic(MEP)}<i>${ic('plus')}</i></span><small>Your story</small></button>${[...fol].filter(h=>AV[h]&&P.some(p=>p.account===h)).sort((a,b)=>seen.has(a)-seen.has(b)).map(h=>`<button data-do="story" data-h="${h}"><span class="i-rg ${seen.has(h)?'i-old':''}">${face(h)}</span><small>${h}</small></button>`).join('')}`;
 const grid=l=>`<div class="i-gr">${l.map((i,k)=>`<button class="${k%10===2||k%10===5?'i-t':''}" data-do="open" data-p="${i}" aria-label="Open ${esc(P[i].title)}"><img src="${img(P[i].n)}" alt=""${pos(P[i])} loading="lazy"></button>`).join('')}</div>`;
 const hits=()=>{const q=find.trim().toLowerCase();return seq.filter(i=>!q||[P[i].title,P[i].caption,P[i].place,P[i].account].join(' ').toLowerCase().includes(q)).slice(0,120)};
 const results=()=>{const l=hits();$('#igr',app).innerHTML=l.length?grid(l):'<p class="i-none">Nothing found. Try cinema, Dhoni or Chennai.</p>'};
 const top=(t,back,x='')=>`<header class="i-hd i-hb"><button class="i-ib" data-go="${back}" aria-label="Back">${ic('arrow-left')}</button>${t}${x}</header>`;
 const nav=()=>`<nav class="i-nav" aria-label="Instagram">${NAV.map(([k,i,n])=>`<button data-go="${k}" aria-label="${n}" ${k===ig.view||(k==='explore'&&ig.view==='post')?'aria-current="page"':''}>${i?ic(i):pic(MEP)}</button>`).join('')}</nav>`;
 const look=i=>{if(i===undefined)return;ig.sel=i;on.see?.(i)};
 const watch=box=>{let raf=0;box.addEventListener('scroll',()=>{raf=raf||requestAnimationFrame(()=>{raf=0;if(dead||!box.isConnected)return;const q=box.getBoundingClientRect(),m=q.top+q.height*.5,x=$$('#ifd>.i-post',box).find(p=>p.getBoundingClientRect().bottom>m);if(x&&+x.dataset.i!==ig.sel)look(+x.dataset.i);
  if(ig.view==='home'&&box.scrollTop+box.clientHeight>box.scrollHeight-1600)$('#ifd',box).insertAdjacentHTML('beforeend',take(4).map(post).join(''))})},{passive:true})};
 let story=null;const close=()=>{$('.i-sheet',scn)?.remove();story?.()};
 ig.show=(v,to)=>{close();ig.view=v;const page=h=>app.innerHTML=`<div class="scr">${h}</div>${nav()}`;
  if(v==='home'){if(!feed.length)take(4);page(`<header class="i-hd"><button class="i-ib" data-go="new" aria-label="New post">${ic('plus')}</button><img src="assets/logos/instagram-word.svg" alt="Instagram"><button class="i-ib i-nt" data-toast="No new notifications" aria-label="Notifications">${ic('heart')}</button></header><div class="i-tray">${tray()}</div><div id="ifd">${feed.map(post).join('')}</div>`);const box=$('.scr',app);watch(box);const i=to??ig.sel,x=$(`.i-post[data-i="${i}"]`,box);if(x&&(to!==undefined||i!==feed[0]))box.scrollTop=x.offsetTop-52;look(feed.includes(i)?i:feed[0])}
  if(v==='post'){make(to);const near=P.map((_,i)=>i).filter(i=>i!==to&&P[i].k===P[to].k&&P[i].person===P[to].person).slice(0,10).map(make);page(`${top('<b>Explore</b>','explore')}<div id="ifd">${[to,...near].map(post).join('')}</div>`);watch($('.scr',app));look(to)}
  if(v==='explore'){page(`<div class="i-sr"><label>${ic('search')}<input id="iq" type="search" placeholder="Search" aria-label="Search posts" autocomplete="off" value="${esc(find)}"></label></div><div id="igr"></div>`);results()}
  if(v==='new'){shot=shot||GAL[0];app.innerHTML=`<header class="i-hd i-hb"><button class="i-ib" data-go="home" aria-label="Cancel">${ic('x')}</button><b>New post</b><button class="i-sh" data-do="share">Share</button></header><div class="scr i-nw0"><div class="i-pv"><img src="${img(shot)}" alt=""></div><label class="i-ca"><img class="i-av" src="${img(MEP)}" alt=""><textarea id="icap" rows="2" maxlength="140" placeholder="Write a caption" aria-label="Caption"></textarea></label><div class="i-ga">${GAL.map(n=>`<button data-shot="${n}" aria-pressed="${n===shot}" aria-label="${n.replace(/-/g,' ')}">${pic(n)}</button>`).join('')}</div></div>${nav()}`}
  if(v==='me'){const mine=P.map((_,i)=>i).filter(i=>P[i].account===ME).reverse(),l=ptab==='mine'?mine:P.map((_,i)=>i).filter(i=>ptab==='likes'?P[i].liked:P[i].saved);page(`<header class="i-hd i-hb"><b class="i-big">${ME}</b></header><div class="i-pf"><span>${pic(MEP)}</span><div><b>${mine.length}</b>posts</div><div><b>412</b>followers</div><div><b>${fol.size+FR.length}</b>following</div></div><p class="i-bio"><b>Kavya</b>Chennai. Dosa, dogs and a decent smash.</p><div class="i-pt">${[['mine','layout-grid','Your posts'],['likes','heart','Posts you liked'],['saved','bookmark','Posts you saved']].map(([k,i,n])=>`<button data-pt="${k}" aria-pressed="${k===ptab}" aria-label="${n}">${ic(i)}</button>`).join('')}</div>${l.length?grid(l):`<p class="i-none">${{mine:'Your posts will show up here. Tap the plus to make one.',likes:'Posts you like will show up here. Double tap a photo to like it.',saved:'Posts you save will show up here. Tap the bookmark on a post.'}[ptab]}</p>`}`)}};
 /* draw one post again, or all of them, without moving the page */
 ig.redraw=i=>$$(i===undefined?'.i-post':`.i-post[data-i="${i}"]`,app).forEach(a=>{const c=$('.i-car',a)?.scrollLeft;a.innerHTML=inner(+a.dataset.i);if(c)$('.i-car',a).scrollLeft=c});
 const redo=(i,k)=>{ig.redraw(i);$(`.i-post[data-i="${i}"] [data-do="${k}"]`,app)?.focus({preventScroll:true})};
 ig.goto=i=>{if(!feed.includes(i))ig.show('post',i);else ig.show('home',i)};
 /* the things a Post can do. The phone and the panel both call these */
 ig.like=i=>{const q=P[i];q.liked=!q.liked;q.likes+=q.liked?1:-1;redo(i,'like');on.act?.('like',i,q.liked)};
 ig.save=i=>{const q=P[i];q.saved=!q.saved;redo(i,'save');if(q.saved)B.toast(phone,'Saved to your profile');on.act?.('save',i,q.saved)};
 ig.comment=(i,t)=>{P[i].comments.unshift([ME,t]);ig.redraw(i);on.act?.('comment',i,t)};
 ig.share=(i,f)=>{P[i].shares++;redo(i,'send');B.toast(phone,`Sent to ${f}`);on.act?.('share',i,f)};
 ig.create=(n,cap)=>{const i=P.length;P.push({n,account:ME,caption:cap||'No caption, just this.',title:n.replace(/-/g,' '),place:'Chennai',pics:[n],k:0,tall:false,age:0,likes:0,com:0,shares:0,liked:false,saved:false,comments:[]});make(i);feed.unshift(i);ig.sel=i;ig.show('home',i);$('.scr',app).scrollTop=0;B.toast(phone,'Your post is live');on.act?.('new',i,cap);return i};
 const sheet=(t,h,c='')=>{close();scn.insertAdjacentHTML('beforeend',`<div class="i-sheet"><div class="${c}" role="dialog" aria-label="${t}"><button class="i-gb" data-do="close" aria-label="Close"></button><h4>${t}</h4>${h}</div></div>`);$('.i-sheet .i-gb',scn).focus({preventScroll:true})};
 const comments=i=>{const q=P[i];sheet('Comments',`<div class="i-cm">${q.comments.map(([w,t])=>`<div>${pic(MEP)}<span><b>${esc(w)}</b><p>${esc(t)}</p></span></div>`).join('')}${q.com?CMS[q.k].map((_,n,l)=>l[(n+q.com)%4]).map((t,n)=>`<div>${pic(FIRST[(q.com*7+n*5)%12])}<span><b>${CMN[(q.com+n*3)%8]} <small>${1+(q.com+n*5)%20}h</small></b><p>${t}</p></span></div>`).join(''):''}</div><form class="i-ci" data-f="${i}"><input placeholder="Add a comment for ${esc(q.account)}" aria-label="Add a comment" autocomplete="off"><button>Post</button></form>`)};
 /* a story: the account's own photos, one after another */
 const open=h=>{close();const l=P.filter(q=>q.account===h).slice(0,3),back=document.activeElement;if(!l.length)return;let k=0,t=0;phone.classList.add('full');
  const draw=()=>{$('.i-st',scn)?.remove();scn.insertAdjacentHTML('beforeend',`<div class="i-st"><img src="${img(l[k].n)}" alt="${esc(l[k].title)}"${pos(l[k])}><div class="i-bs">${l.map((_,n)=>`<i><u style="width:${n<k?100:0}%"></u></i>`).join('')}</div><header>${face(h)}<b>${esc(h)}</b><small>${l[k].age%24||1}h</small><button data-st="x" aria-label="Close story">${ic('x')}</button></header><button class="i-z" data-st="-1" aria-label="Back"></button><button class="i-z i-zr" data-st="1" aria-label="Next"></button></div>`);t=0;$('.i-st',scn).onclick=e=>{const b=e.target.closest('[data-st]');if(!b)return;e.stopPropagation();b.dataset.st==='x'?end():step(+b.dataset.st)};$('[data-st="1"]',scn).focus({preventScroll:true})};
  const step=d=>{k+=d;if(k<0)k=0;if(k>=l.length)return end();draw()},tm=setInterval(()=>{if(document.hidden)return;t+=50;const u=$$('.i-bs u',scn)[k];if(u)u.style.width=t/45+'%';if(t>=4500)step(1)},50);timers.push(tm);
  const end=()=>{clearInterval(tm);story=null;seen.add(h);$('.i-st',scn)?.remove();phone.classList.remove('full');$$(`.i-rg[data-h="${h}"],[data-h="${h}"] .i-rg`,app).forEach(r=>r.classList.add('i-old'));back?.isConnected&&back.focus({preventScroll:true})};story=end;draw()};
 let lt=0,li=-1;
 phone.addEventListener('click',e=>{if(e.target.classList.contains('i-sheet'))return close();const b=e.target.closest('button'),box=e.target.closest('[data-i]'),a=e.target.closest('[data-a]');
  const i=b?.dataset.p!==undefined?+b.dataset.p:box?+box.dataset.i:-1;
  if(a&&on.tap&&i>=0)on.tap(a.dataset.a,i);
  if(!b){if(!a||a.dataset.a!=='photo')return;const n=performance.now();if(n-lt<350&&li===i){lt=0;if(!P[i].liked)ig.like(i);$(`.i-post[data-i="${i}"] .i-pic`,app)?.insertAdjacentHTML('beforeend',ic('heart','i-pop'));timers.push(setTimeout(()=>$('.i-pop',app)?.remove(),900))}else{lt=n;li=i}return}
  const D=b.dataset,k=D.do;
  if(D.toast)B.toast(phone,D.toast);
  if(D.go){if(D.go==='home'&&ig.view==='home')return $('.scr',app).scrollTo({top:0,behavior:B.quiet()?'auto':'smooth'});ig.show(D.go);$(`.i-nav [data-go="${D.go}"]`,app)?.focus({preventScroll:true})}
  if(D.pt){ptab=D.pt;ig.show('me');$(`[data-pt="${ptab}"]`,app).focus({preventScroll:true})}
  if(D.shot){shot=D.shot;$('.i-pv img',app).src=img(shot);$$('[data-shot]',app).forEach(x=>x.setAttribute('aria-pressed',x===b))}
  if(k==='share')ig.create(shot,$('#icap',app).value.trim());
  if(k==='like')ig.like(i);if(k==='save')ig.save(i);if(k==='story')open(D.h);if(k==='comments')comments(i);if(k==='close')close();
  if(k==='follow'){fol.add(D.h);ig.redraw();B.toast(phone,`You follow ${D.h}`)}
  if(k==='open')ig.show('post',i);
  if(k==='more')sheet('Options',`<button data-do="save" data-p="${i}">${ic('bookmark')}${P[i].saved?'Remove from saved':'Save'}</button><button data-do="send" data-p="${i}">${ic('send')}Send to a friend</button>`,'i-mn');
  if(k==='send')sheet('Send to',`<div class="i-to">${FR.map(f=>`<button data-to="${f[0]}" data-p="${i}">${ball(f)}${f[0]}</button>`).join('')}</div>`);
  if(k==='save'&&b.closest('.i-sheet'))close();
  if(D.to){close();ig.share(i,D.to)}});
 phone.addEventListener('submit',e=>{e.preventDefault();const f=e.target.dataset.f,t=$('input',e.target).value.trim();if(!t||f===undefined)return;ig.comment(+f,t);comments(+f)});
 phone.addEventListener('input',e=>{if(e.target.id==='iq'){find=e.target.value;results()}});
 phone.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
 phone.addEventListener('scroll',e=>{const c=e.target;if(!c.classList?.contains('i-car'))return;const k=Math.round(c.scrollLeft/c.clientWidth),a=c.closest('.i-post');$$('.i-dots i',a).forEach((d,n)=>d.classList.toggle('i-on',n===k));$('.i-pic u',a).textContent=`${k+1}/${c.children.length}`},true);
 ig.off=()=>{dead=true;timers.forEach(t=>{clearInterval(t);clearTimeout(t)})};ig.sel=make(seq[0]);
 return ig};
})();
