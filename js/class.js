/* Class and objects. One class, and every post on the feed is an object made from it. */
(function(){
const{$,$$,esc,ic,co}=B;
LAB.class={name:'Class and objects',html:()=>`${B.lead('Class and objects','Scroll Instagram. Every post is laid out the same way, yet no two are the same post. The layout is the class. Each post is an object.',[['Class','The design. It says what a post looks like, and holds no post of its own.'],['Object','One real thing made from the design. You can make as many as you like.'],['In Python',`${co('class Post:',{cls:['Post']})} writes the design. ${co('Post()',{cls:['Post']})} makes one object from it.`]])}
${B.bench(B.igPhone())}
${B.run('Run it yourself','Two classes and four objects. Make a third account, or add another post, then run it again.','class',`class Post:
    pass

class Account:
    pass

post_1 = Post()
post_2 = Post()
post_3 = Post()
kavya = Account()

print(type(post_1))
print(type(kavya))
print(isinstance(post_1, Post))
print(isinstance(kavya, Post))
print(post_1 is post_2)`)}
${B.uses('The same idea in apps you know',[['Contacts',`${co('Contact',{cls:['Contact']})} is the class. Amma, Anu and the plumber are objects. Each has a name and a number, and none of them is another.`],['Swiggy and Zomato',`${co('Order',{cls:['Order']})} is the class. Last night's biryani is one object and today's dosa is another, even from the same hotel.`],['Data science',`${co('DataFrame',{cls:['DataFrame']})} is a class in pandas. Every table you load is an object of it, and so is every model you train in scikit-learn.`]])}
${B.quizBox('class',[
 {ask:'How many objects are made here?',code:`class Post:\n    pass\n\npost_1 = Post()\npost_2 = Post()`,opts:['2','1','3','0'],why:'Each call to Post() makes one object. Writing the class makes none.'},
 {ask:'What does this print?',code:`class Post:\n    pass\n\na = Post()\nb = Post()\nprint(a is b)`,opts:['False','True','Post','Error'],why:'The two calls made two objects. They look alike, but they are not the same one.'},
 {ask:'What does this print?',code:`class Post:\n    pass\n\na = Post()\nb = a\nprint(a is b)`,opts:['True','False','None','Error'],why:'There is only one call to Post(). The second line gives the same object another name.'},
 {ask:'Which one is the class?',words:1,opts:['The form every contact is saved in','Amma’s contact','The phone number 98400 12345','The act of calling Amma'],why:'The form is the design. Each saved contact is an object made from it.'},
 {ask:'What does this print?',code:`class Post:\n    pass\n\npost_1 = Post()\nprint(isinstance(post_1, Post))`,opts:['True','False','Post','Error'],why:'post_1 was made from Post, so it is an instance of Post. Instance is another word for object.'}])}`,
run(el){const w=$('#w',el),phone=$('#igapp',el);let ig,ask=-1,bp=false,ev=null,dead=false;
 const ASK=[['type',n=>`type(${n})`,()=>({raw:"<class '__main__.Post'>"}),'It names the class this object was made from. Here __main__ is the file you are running.'],['is',n=>`${n} is ${other()}`,()=>false,'Two calls to Post() give two objects, however alike they look.'],['inst',n=>`isinstance(${n}, Post)`,()=>true,'Was this object made from Post? Instance is another word for object.']];
 const other=()=>ig.name(ig.made.find(i=>i!==ig.sel));
 const mini=i=>{const p=ig.P[i];return`<div class="mini0"><p><img src="${B.igImg(p.account===ig.ME?'the-starry-night':window.AVATARS[p.account]||'moon')}" alt="">${esc(p.account)}</p><img src="${B.igImg(p.n)}" alt=""${p.pos?` style="object-position:${p.pos}"`:''}><div>${ic('heart')}${ic('message-circle')}${ic('send')}${ic('bookmark')}</div></div>`};
 const blue=`<div class="mini0 mb0"><p><i></i>account</p><span>photo</span><div>${ic('heart')}${ic('message-circle')}${ic('send')}${ic('bookmark')}</div></div>`;
 const draw=()=>{if(dead)return;const i=ig.sel,n=ig.name(i),k=ig.P[i].id,all=ig.made.length,o={cls:['Post'],obj:ig.made.map(ig.name)};
  const from=Math.max(1,Math.min(k-1,all-3)),to=Math.min(all,from+3),code=`class Post:\n    pass\n${from>1?`\n# ${from-1} more above\n`:'\n'}${Array.from({length:to-from+1},(_,j)=>`post_${from+j} = Post()`).join('\n')}`,lit=code.split('\n').indexOf(`${n} = Post()`)+1;
  w.innerHTML=`${B.now(ev==='new'?'You shared a post, so Python made one more object':'Now in the middle of the screen',`${n} = Post()`,{...o,ic:ev==='new'?'square-plus':'smartphone'})}
<div class="two0"><div class="bp ${bp?'':''}"><header><small>class</small><b>Post</b><em>The design, with nothing filled in</em></header>${blue}</div><div class="ob"><header><b>${n}</b><small>an object</small></header>${mini(i)}</div></div>
<label class="sw0"><input type="checkbox" id="bpx" ${bp?'checked':''}><span><b>See the class on the phone</b><small>Take every value away and all the posts turn into the same design.</small></span></label>
<div class="hd0"><h3>Objects made so far: ${all}</h3><button class="b2" data-new>${ic('plus')}Make one more</button></div>
<div class="objs">${ig.made.slice(-24).reverse().map(j=>`<button data-j="${j}" aria-pressed="${j===i}" aria-label="Go to ${ig.name(j)}"><img src="${B.igImg(ig.P[j].n)}" alt=""${ig.P[j].pos?` style="object-position:${ig.P[j].pos}"`:''}><span>${ig.name(j)}</span></button>`).join('')}</div>
${B.src(code,{...o,on:[lit]})}
<h3>Ask Python about it</h3><div class="asks">${ASK.map(([,q,a,why],j)=>`<button data-ask="${j}" aria-expanded="${ask===j}"><code>${B.hl(q(n),o)}</code>${ask===j?`${B.ret(a())}<small>${why}</small>`:'<span class="go0">Ask</span>'}</button>`).join('')}</div>`};
 w.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!ig)return;const D=b.dataset;
  if(D.ask!==undefined){ask=ask===+D.ask?-1:+D.ask;draw();$(`[data-ask="${D.ask}"]`,w).focus({preventScroll:true})}
  if(D.j!==undefined){ev=null;ig.goto(+D.j);$(`[data-j="${D.j}"]`,w)?.focus({preventScroll:true})}
  if('new'in D){ig.show('new');B.toast(phone,'Pick a photo, then tap Share')}});
 w.addEventListener('change',e=>{if(e.target.id==='bpx'){bp=e.target.checked;phone.classList.toggle('bpv',bp);if(bp&&ig.view!=='home'&&ig.view!=='post')ig.show('home')}});
 B.insta(phone,{see(i){ev=null;draw()},act(k,i){if(k==='new'){ev='new';draw()}}}).then(x=>{if(dead)return x.off();ig=x;ig.show('home')},()=>w.innerHTML=B.offline);
 return()=>{dead=true;ig?.off()}}};
})();
