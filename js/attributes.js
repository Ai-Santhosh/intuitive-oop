/* Attributes. What one post remembers about itself, and what the class keeps for all of them. */
(function(){
const{$,$$,esc,ic,co}=B;
const KEYS=[['account','str'],['place','str'],['caption','str'],['likes','int'],['liked','bool'],['saved','bool'],['shares','int']];
const SAY={account:'You tapped the account name',place:'You tapped the place',caption:'You tapped the caption',likes:'You tapped the heart',comments:'You opened the comments',saved:'You tapped the bookmark',shares:'You tapped send',photo:'You tapped the photo'};
LAB.attributes={name:'Attributes',html:()=>`${B.lead('Attributes','An attribute is a value an object remembers. Some people call them features. Tap any part of a post to read it, or change a value here and watch the phone.',[['What it is','A name with a value, kept inside one object. Your likes are not my likes.'],['How it is written',`${co('post_1.likes',{obj:['post_1']})} reads it. ${co('post_1.likes = 90',{obj:['post_1']})} changes it.`],['In data science','A column in a table is a feature. Each row is one object, and its cells are the attributes.']])}
${B.bench(B.igPhone())}
${B.run('Run it yourself','Give the second post its own likes, or add a new attribute to only one of them. Step through the run and watch each value land.','attributes',`class Post:
    app = "Instagram"        # class attribute, shared by all

post_1 = Post()
post_1.account = "themidnightdosa"
post_1.likes = 5021

post_2 = Post()
post_2.account = "mrs.biscuit.pug"
post_2.likes = 880

print(post_1.account, post_1.likes)
print(post_2.account, post_2.likes)
print(post_1.app, post_2.app)

post_2.likes = post_2.likes + 20
print(post_1.likes, post_2.likes)

Post.app = "Threads"
print(post_1.app, post_2.app)
print(vars(post_2))`)}
${B.sec('Two places a value can live','Ask an object for an attribute and Python looks in the object first. If the name is not there, it looks in the class.',`<div class="kinds k2"><div><h3>Object attribute</h3><p>Written with the object's name. Only that object has it.</p>${B.src(`post_1.likes = 5021\npost_2.likes = 880`,{obj:['post_1','post_2'],copy:0})}<p>Caption, likes, place, price, balance. Anything that differs from one to the next.</p></div><div><h3>Class attribute</h3><p>Written inside the class. One value, and every object can read it.</p>${B.src(`class Post:\n    max_caption = 2200`,{copy:0})}<p>The longest caption allowed, the GST rate, the name of the app. Anything that is the same for all of them.</p></div></div>`)}
${B.quizBox('attributes',[
 {ask:'What does this print?',code:`class Post:\n    pass\n\na = Post()\nb = Post()\na.likes = 10\nb.likes = 99\nprint(a.likes)`,opts:['10','99','109','Error'],why:'Each object keeps its own likes. Changing b does not touch a.'},
 {ask:'What does this print?',code:`class Post:\n    app = "Instagram"\n\na = Post()\nb = Post()\nPost.app = "Threads"\nprint(a.app, b.app)`,opts:['Threads Threads','Instagram Instagram','Threads Instagram','Error'],why:'app lives in the class. Neither object has its own, so both read the new value.'},
 {ask:'What does this print?',code:`class Post:\n    app = "Instagram"\n\na = Post()\nb = Post()\na.app = "Threads"\nprint(a.app, b.app)`,opts:['Threads Instagram','Threads Threads','Instagram Instagram','Error'],why:'This wrote app on a only. Python finds it there first. b has none, so it reads the class.'},
 {ask:'What happens here?',code:`class Post:\n    pass\n\na = Post()\na.likes = 10\nprint(a.views)`,opts:["AttributeError: 'Post' object has no attribute 'views'",'0','None','10'],why:'Nobody ever gave a an attribute called views, and the class has none either.'},
 {ask:'Which of these belongs in the class, not in each object?',words:1,opts:['The GST rate on every bill','The name of the customer','The amount on the bill','The date of the bill'],why:'It is the same for every bill, so one shared value is enough. The others change from bill to bill.'}])}`,
run(el){const w=$('#w',el),phone=$('#igapp',el);let ig,dead=false,ev=null,log=[];const extra=new Map();
 const val=(p,k)=>k==='comments'?p.com+p.comments.length:k==='photo'?p.n.split('/').pop()+'.jpg':p[k];
 const draw=()=>{if(dead)return;const i=ig.sel,p=ig.P[i],n=ig.name(i),o={cls:['Post'],obj:[n]},ex=extra.get(i)||[],own=p.hide!==undefined&&p.hide!==null;
  const box=(k,t)=>t==='bool'?`<select data-k="${k}" aria-label="${k}"><option ${p[k]?'':'selected'}>False</option><option ${p[k]?'selected':''}>True</option></select>`:`<input data-k="${k}" value="${esc(p[k])}" aria-label="${k}" autocomplete="off" ${t==='int'?'inputmode="numeric"':'maxlength="140"'}>`;
  w.innerHTML=`<div id="ev">${head()}</div>
<div class="ob edit"><header><b>${n}</b><small>made from Post</small></header><table>${KEYS.map(([k,t])=>`<tr data-r="${k}"><th>${k}</th><td>${box(k,t)}</td><td class="ty">${t}</td></tr>`).join('')}${ex.map(([k,v])=>`<tr class="hot"><th>${esc(k)}</th><td><span>${esc(B.repr(v))}</span></td><td class="ty">${B.kind(v)}</td></tr>`).join('')}</table></div>
<form class="addf" novalidate><label class="f"><small>New attribute</small><input name="k" placeholder="mood" autocomplete="off" maxlength="20"></label><label class="f"><small>Its value</small><input name="v" placeholder="hungry" autocomplete="off" maxlength="60"></label><button class="b2">Add it</button><p class="err" role="status"></p></form>
<h3>One value for every post</h3><p class="q0">Instagram can hide like counts. Kept in the class, one switch changes the whole feed.</p>
<div class="two0"><label class="sw0"><input type="checkbox" data-h="all" ${ig.hide?'checked':''}><span><b>Hide likes on every post</b><small>${co(`Post.hide_likes = ${B.repr(ig.hide)}`,o)}</small></span></label><label class="sw0"><input type="checkbox" data-h="one" ${(p.hide??ig.hide)?'checked':''}><span><b>Hide likes on this post only</b><small>${own?co(`${n}.hide_likes = ${B.repr(p.hide)}`,o):'It has no value of its own yet'}</small></span></label></div>
<div class="look0"><b>${co(`${n}.hide_likes`,o)}</b><ol><li class="${own?'yes':'no'}"><span>Look in ${n}</span>${own?B.ret(p.hide):'<em>not there</em>'}</li>${own?'':`<li class="yes"><span>Look in the class Post</span>${B.ret(ig.hide)}</li>`}</ol></div>
<h3>The code so far</h3>${B.src(`class Post:\n    hide_likes = ${B.repr(ig.hide)}\n\n${n} = Post()\n${KEYS.slice(0,5).map(([k])=>`${n}.${k} = ${B.repr(p[k])}`).join('\n')}${log.length?`\n\n# what you did\n${log.slice(-6).join('\n')}`:''}`,{...o,obj:[n,...ig.made.map(ig.name)]})}`;lit()};
 const head=()=>{const p=ig.P[ig.sel],n=ig.name(ig.sel),o={cls:['Post'],obj:[n]};return ev?.set?B.now(ev.say,ev.line,{...o,ic:'sliders-horizontal'}):ev?.k?B.now(SAY[ev.k],`${n}.${ev.k}`,{...o,ic:'mouse-pointer-2',ret:val(p,ev.k)}):B.now('Now in the middle of the screen. Tap any part of it',`${n}.caption`,{...o,ret:p.caption})};
 const lit=()=>{const r=$(`[data-r="${ev?.k}"]`,w);r?.classList.add('hot')};
 const say=(k,line,text)=>{ev={k,set:1,line,say:text};log.push(line)};
 const flash=k=>{$$('[data-r]',w).forEach(r=>r.classList.remove('hot'));void w.offsetWidth;$(`[data-r="${k}"]`,w)?.classList.add('hot');$('#ev',w).innerHTML=head()};
 w.addEventListener('input',e=>{const k=e.target.dataset.k;if(!k||!ig)return;const p=ig.P[ig.sel],t=KEYS.find(x=>x[0]===k)[1];let v=e.target.value;
  if(t==='int'){if(!/^\d{1,9}$/.test(v.trim())){e.target.setAttribute('aria-invalid','true');return}e.target.removeAttribute('aria-invalid');v=+v}
  if(t==='bool')v=v==='True';p[k]=v;ev={k,set:1,line:`${ig.name(ig.sel)}.${k} = ${B.repr(v)}`,say:'You changed one value of one object'};ig.redraw(ig.sel);flash(k)});
 w.addEventListener('change',e=>{if(!ig)return;const h=e.target.dataset.h,p=ig.P[ig.sel];
  if(e.target.dataset.k){if(ev?.set&&log.at(-1)!==ev.line){log.push(ev.line);const y=document.activeElement?.dataset?.k;draw();if(y)$(`[data-k="${y}"]`,w)?.focus({preventScroll:true})}return}
  if(!h)return;if(h==='all'){ig.hide=e.target.checked;say('',`Post.hide_likes = ${B.repr(ig.hide)}`,'You changed the class, so every post reads the new value')}else{p.hide=e.target.checked;say('',`${ig.name(ig.sel)}.hide_likes = ${B.repr(p.hide)}`,'You gave this one object its own value')}
  ig.redraw();draw();$(`[data-h="${h}"]`,w).focus({preventScroll:true})});
 w.addEventListener('submit',e=>{e.preventDefault();const f=e.target,k=f.k.value.trim(),t=f.v.value.trim(),err=$('.err',f),bad=!/^[A-Za-z_]\w*$/.test(k)?'A name needs letters, numbers or _ only, and cannot start with a number.':'False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda nonlocal not or pass raise return try while with yield'.split(' ').includes(k)?`${k} already means something in Python. Pick another name.`:!t?'Give it a value too.':'';if(bad){err.textContent=bad;return}
  const v=/^-?\d+$/.test(t)?+t:t==='True'?true:t==='False'?false:t,i=ig.sel,l=extra.get(i)||[],p=ig.P[i];
  if(KEYS.some(x=>x[0]===k)){const ty=KEYS.find(x=>x[0]===k)[1];if((ty==='int')!==(typeof v==='number')||(ty==='bool')!==(typeof v==='boolean')){err.textContent=`${k} is already on this post and holds ${ty==='int'?'a number':ty==='bool'?'True or False':'text'}.`;return}p[k]=v;ig.redraw(i)}else extra.set(i,[...l.filter(x=>x[0]!==k),[k,v]].slice(-4));
  say(k,`${ig.name(i)}.${k} = ${B.repr(v)}`,'A new attribute, on this object only');draw();$('[name=k]',w).focus({preventScroll:true})});
 B.insta(phone,{see(){ev=null;draw()},tap(k){if(!KEYS.some(x=>x[0]===k)&&!SAY[k])return;ev={k};if(k==='likes'||k==='saved'||k==='shares')return;draw()},act(k,i,x){if(k==='new'){ev=null;return draw()}const a={like:'likes',save:'saved',share:'shares',comment:'comments'}[k];ev={k:a};if(ig.sel===i)draw()}}).then(x=>{if(dead)return x.off();ig=x;ig.show('home')},()=>w.innerHTML=B.offline);
 return()=>{dead=true;ig?.off()}}};
})();
