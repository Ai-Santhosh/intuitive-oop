/* Constructor. Add to cart makes one CartItem, and __init__ fills it line by line. */
(function(){
const{$,$$,esc,ic,inr,co}=B;
const TB=[['house','Home'],['user','You'],['shopping-cart','Cart'],['menu','Menu']];
B.stars=n=>`<span class="strs" role="img" aria-label="${n} stars out of 5"><u style="--w:${n*20}%"></u></span>`;
B.amzPhone=(id='app')=>B.phone(`<div class="ap"><header class="aph"><button data-nav="Home" aria-label="Back to the shop">${ic('arrow-left')}</button><label>${ic('search')}<input id="as" type="search" placeholder="Search Amazon.in" aria-label="Search products" autocomplete="off"></label></header><div class="scr"><div id="page"></div></div><div class="abuy" id="buy"></div><nav class="apt" aria-label="Amazon">${TB.map(([i,n])=>`<button data-nav="${n}">${ic(i)}${n==='Cart'?'<b id="cc">0</b>':''}<small>${n}</small></button>`).join('')}</nav></div>`,'amzp',id);
const CLS=`class CartItem:
    def __init__(self, name, price, qty=1):
        self.name = name
        self.price = price
        self.qty = qty

    def total(self):
        return self.price * self.qty`;
const short=t=>t.split(/,| \(/)[0].slice(0,34).trim();
LAB.init={name:'Constructor',html:()=>`${B.lead('Constructor','Tap Add to cart. Amazon makes a new object, and the constructor fills it in before anyone can use it.',[['What it is','A method called __init__. It runs by itself, once, every time an object is made.'],['How it is written',`${co('def __init__(self, name, price):')} with two underscores on each side.`],['Why it helps','No half-filled objects. Every item in the cart starts with a name, a price and a quantity.']])}
${B.bench(B.amzPhone())}
${B.sec('Three shapes of constructor','A class has one __init__. What you put in its brackets decides how objects are made.',`<div class="kinds"><div><h3>No parameters</h3><p>Every object starts the same. This is also called a default constructor.</p>${B.src(`class Cart:\n    def __init__(self):\n        self.items = []\n\ncart = Cart()\nprint(cart.items)`,{copy:0})}<div class="out0">[]</div></div><div><h3>With parameters</h3><p>Each object starts with the values you hand over.</p>${B.src(`class CartItem:\n    def __init__(self, name, price):\n        self.name = name\n        self.price = price\n\nbat = CartItem("Bat", 3499)\nprint(bat.price)`,{copy:0})}<div class="out0">3499</div></div><div><h3>With a default value</h3><p>Leave it out and Python uses the value after the equals sign.</p>${B.src(`class CartItem:\n    def __init__(self, name, qty=1):\n        self.name = name\n        self.qty = qty\n\nmug = CartItem("Mug")\nballs = CartItem("Ball", 6)\nprint(mug.qty, balls.qty)`,{copy:0})}<div class="out0">1 6</div></div></div>`)}
${B.run('Run it yourself','Step through and watch each object go from empty to full. Then take the price away from one call and see what Python says.','init',`class CartItem:
    def __init__(self, name, price, qty=1):
        self.name = name
        self.price = price
        self.qty = qty

    def total(self):
        return self.price * self.qty

item_1 = CartItem("Cricket Bat", 3499)
item_2 = CartItem("Coffee", 549, 2)
item_3 = CartItem(price=279, name="Mug", qty=4)

cart = [item_1, item_2, item_3]
for item in cart:
    print(item.name, item.total())

print("To pay:", sum(item.total() for item in cart))`)}
${B.uses('Keep in mind',[['You never call it by name',`Write ${co('CartItem("Mug", 279)',{cls:['CartItem']})}. Python makes the object, then calls __init__ on it for you.`],['It fills the object, it does not return one','__init__ must return nothing. Put return 5 in it and Python stops with a TypeError.'],['Only one per class','Write __init__ twice and the second replaces the first. For another way to make an object, give a parameter a default value.']])}
${B.quizBox('init',[
 {ask:'What does this print?',code:`class CartItem:\n    def __init__(self, name, qty=1):\n        self.name = name\n        self.qty = qty\n\na = CartItem("Mug")\nprint(a.qty)`,opts:['1','0','None','Error'],why:'No quantity was given, so the default after the equals sign was used.'},
 {ask:'What happens here?',code:`class CartItem:\n    def __init__(self, name, price):\n        self.name = name\n        self.price = price\n\na = CartItem("Mug")`,opts:["TypeError: CartItem.__init__() missing 1 required positional argument: 'price'",'The price becomes None','The price becomes 0','Nothing at all'],why:'price has no default, so every call has to give one.'},
 {ask:'How many times does __init__ run?',code:`class Cart:\n    def __init__(self):\n        print("made")\n\na = Cart()\nb = Cart()\nc = a`,opts:['2','3','1','0'],why:'It runs once for each object made. The last line only gives a second name to the first object.'},
 {ask:'What does this print?',code:`class Cart:\n    def __init__(self):\n        self.items = []\n\na = Cart()\nb = Cart()\na.items.append("Bat")\nprint(len(a.items), len(b.items))`,opts:['1 0','1 1','0 0','Error'],why:'__init__ ran once for each cart, so each one got its own empty list.'},
 {ask:'What happens here?',code:`class CartItem:\n    def __init__(self, name):\n        item_name = name\n\na = CartItem("Mug")\nprint(a.item_name)`,opts:["AttributeError: 'CartItem' object has no attribute 'item_name'",'Mug','None','name'],why:'Without self. in front, item_name was only a local variable, and it was gone when __init__ finished.'}])}`,
run(el){const w=$('#w',el),phone=$('#app',el),wish=new Set(),tm=[];let dead=false,P=[],cur=null,qty=1,view='page',find='',dep='',seen=[143,100,34,172],cart=[],made=0,ev=null,shown=null,msg='';
 const im=x=>`<img src="assets/img/products/${x[0]}.webp" alt="" loading="lazy">`,cnt=x=>(40+Math.floor(B.hash('n'+x[0])**2*9000)).toLocaleString('en-IN'),by=id=>P.find(x=>x[0]===id),rs=x=>`<sup>₹</sup>${inr(x).replace('₹','')}`;
 const starry=x=>`<span class="z-s">${B.stars(x[4])}<small>${cnt(x)}</small></span>`,off=x=>Math.min(1500,Math.max(1,x<200?Math.round(x*.1):Math.round(x*.01)*10));
 const tile=x=>`<button class="z-t" data-id="${x[0]}"><span class="z-i">${im(x)}</span><b>${esc(x[1])}</b>${starry(x)}<strong>${rs(x[3])}</strong><small>${inr(off(x[3]))} coupon</small></button>`;
 const row=(t,l)=>l.length?`<section class="z-r"><h4>${t}</h4><div>${l.map(tile).join('')}</div></section>`:'',mix=l=>l.slice().sort((a,b)=>B.hash('m'+a[0])-B.hash('m'+b[0]));
 const DV=`<p class="dlv">${ic('map-pin')}Deliver to Chennai 600017</p>`,DP=()=>[...new Set(P.map(x=>x[2]))];
 const shop=()=>{const low=d=>Math.min(...P.filter(x=>x[2]===d).map(x=>x[3]));return`${DV}<div class="z-c">${DP().map(d=>`<button data-dep="${d}"><span>${im(P.find(x=>x[2]===d))}</span><small>${d}</small></button>`).join('')}</div>
  <div class="z-b" tabindex="0" aria-label="Departments">${[['Sports','#0b5d4b'],['Kitchen','#8a3b12'],['Headphones and speakers','#233a75'],['Shoes','#5b2a6e']].filter(([d])=>P.some(x=>x[2]===d)).map(([d,c])=>`<button data-dep="${d}" style="background:${c}"><span><b>${d}</b>From ${inr(low(d))}</span>${P.filter(x=>x[2]===d).slice(0,3).map(x=>`<i>${im(x)}</i>`).join('')}</button>`).join('')}</div>
  <section class="z-k"><h4>Keep shopping for</h4><div>${seen.map(by).filter(Boolean).slice(0,4).map(x=>`<button data-id="${x[0]}"><span class="z-i">${im(x)}</span>${esc(x[1])}</button>`).join('')}</div></section>${row('Rated 4.6 and up',mix(P.filter(x=>x[4]>=4.6)))}<section class="z-g"><h4>More to explore</h4><div>${mix(P).map(tile).join('')}</div></section>`};
 const results=()=>{const q=find.toLowerCase().split(/\s+/).filter(Boolean),l=P.filter(x=>(!dep||x[2]===dep)&&q.every(t=>[x[1],x[2],x[5]].join(' ').toLowerCase().includes(t)));return`<p class="z-n">${l.length} ${l.length===1?'result':'results'} ${dep?`in <b>${dep}</b>`:`for <b>${esc(find.trim())}</b>`}</p>${l.map(x=>`<button class="z-l" data-id="${x[0]}"><span class="z-i">${im(x)}</span><span><b>${esc(x[1])}</b>${starry(x)}<strong>${rs(x[3])}</strong><small>${inr(off(x[3]))} coupon</small><small>Delivery <b>tomorrow</b></small></span></button>`).join('')||'<p class="z-n">Try phone, cricket, shoes or coffee.</p>'}`};
 const menu=()=>`<section class="z-m"><h4>Shop by department</h4><div>${DP().map(d=>`<button data-dep="${d}">${d}${im(P.find(x=>x[2]===d))}</button>`).join('')}</div></section>`;
 const you=()=>`<section class="z-y"><h4>Hello, Kavya</h4><p>Tap the heart on a product and it is kept here.</p></section>${row('Your Wish List',[...wish].map(by).filter(Boolean))}${row('Recently viewed',seen.map(by).filter(Boolean))}`;
 const product=()=>{const x=cur,near=P.filter(y=>y[2]===x[2]&&y!==x);return`${DV}<article class="pdp"><p class="brand1">${x[2]}<span>${x[4]} ${starry(x)}</span></p><h3 tabindex="-1">${esc(x[1])}</h3><div class="shot"><img src="assets/img/products/${x[0]}.webp" alt="${esc(x[1])}"><button class="z-h" data-wish aria-pressed="${wish.has(x[0])}" aria-label="Add to Wish List">${ic('heart')}</button></div>
  <p class="cost">${rs(x[3])}</p><p class="tax">Inclusive of all taxes</p><p><b>Free delivery</b> tomorrow, 8 am to 12 pm</p><p class="stk">In stock</p><label class="qsel">Quantity: <select id="qs">${[1,2,3,4,5,6,8,10].map(n=>`<option ${n===qty?'selected':''}>${n}</option>`).join('')}</select></label></article>${row('Products related to this item',near)}<section class="z-g"><h4>More to explore</h4><div>${mix(P).filter(y=>y!==x).slice(0,40).map(tile).join('')}</div></section>`};
 const sum=()=>cart.reduce((a,c)=>a+c.price*c.qty,0),units=()=>cart.reduce((a,c)=>a+c.qty,0);
 const basket=()=>cart.length?`<section class="z-w"><p class="sub">Subtotal <b>${rs(sum())}</b></p><button class="ybt" data-order>Proceed to Buy (${units()} ${units()===1?'item':'items'})</button>${cart.map(c=>`<article data-n="${c.n}">${c.id?`<button data-id="${c.id}" aria-label="Open ${esc(c.name)}"><img src="assets/img/products/${c.id}.webp" alt=""></button>`:`<span class="z-e">${ic('package')}</span>`}<div><b>${esc(c.full||c.name)}</b><strong>${rs(c.price)}</strong><small>In stock</small><p><span class="stp"><button data-q="-1" aria-label="${c.qty===1?'Remove':'One less'}">${ic(c.qty===1?'trash':'minus')}</button><i>${c.qty}</i><button data-q="1" aria-label="One more">${ic('plus')}</button></span><button data-del>Delete</button></p></div></article>`).join('')}</section>${row('Recommended for you',mix(P).slice(3,15))}`:`<section class="z-0">${ic('shopping-cart')}<h4>Your cart is empty</h4><p>An empty list, waiting for CartItem objects.</p><button class="ybt" data-nav="Home">Go shopping</button></section>${row('Recently viewed',seen.map(by).filter(Boolean))}`;
 const TABOF={shop:'Home',find:'Home',page:'Home',cart:'Cart',menu:'Menu',you:'You'};
 const draw=keep=>{const s=$('.scr',phone),y=s.scrollTop;$('#page',phone).innerHTML={shop,find:results,menu,you,page:product,cart:basket}[view]();$('#buy',phone).innerHTML=view==='page'?`<button class="ybt" data-add>Add to cart</button><button class="obt" data-order>Buy Now</button>`:'';$$('.apt [data-nav]',phone).forEach(b=>{const on=b.dataset.nav===TABOF[view];b.classList.toggle('now1',on);on?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current')});$('#cc',phone).textContent=units();s.scrollTop=keep?y:0};
 const turn=v=>{view=v;draw()};
 /* ---- the panel ---- */
 const O=()=>({cls:['CartItem'],obj:cart.map(c=>c.n)});
 w.innerHTML=`<div id="ev"></div><div id="tr"></div><div id="ob"></div><div class="hd0"><h3>The cart</h3><span id="sum"></span></div><div class="asks" id="ls"></div><h3>Make one by hand</h3><p class="q0">Leave a box empty and that value is not passed. One of the three has a default. Which boxes can you leave out?</p><form class="mk" id="mk" novalidate><label class="f"><small>name</small><input name="n" value="Filter coffee" autocomplete="off" maxlength="30"></label><label class="f"><small>price</small><input name="p" value="" inputmode="numeric" autocomplete="off" maxlength="7" placeholder="empty"></label><label class="f"><small>qty</small><input name="q" value="" inputmode="numeric" autocomplete="off" maxlength="3" placeholder="empty"></label><div id="ln"></div><button class="b1">Run this line</button><div class="bad0" id="mg" role="status"></div></form>`;
 const tr=B.tracer($('#tr',w),CLS+`\n\nitem_1 = CartItem("Cricket Bat", 3499)`,{cls:['CartItem'],obj:['item_1'],idle:'Tap Add to cart and the lines run one at a time.'});
 const obj=(s,hot,sub)=>{$('#ob',w).innerHTML=s?B.card(s.n,'CartItem',['name','price','qty'].filter(k=>s[k]!==undefined).map(k=>[k,s[k],k===hot?'hot':'']),{sub,end:s.name===undefined?'<p class="nil">Empty. It exists, but it has no attributes yet.</p>':''}):''};
 const list=()=>{$('#sum',w).innerHTML=B.ret(sum(),{});$('#ls',w).innerHTML=cart.map(c=>`<div><code>${B.hl(`${c.n}.total()`,O())}</code>${B.ret(c.price*c.qty)}<small>${esc(c.name)}, ${inr(c.price)} × ${c.qty}</small></div>`).join('')||'<div><code>cart = []</code><small>Nothing in it. The badge on the Cart tab shows 0.</small></div>'};
 const head=()=>{$('#ev',w).innerHTML=ev?B.now(ev.say,ev.line,{...O(),obj:[ev.n],ic:ev.ic,...(ev.ret!==undefined?{ret:ev.ret}:{})}):cur?B.now('On the phone now. Tap Add to cart to run this line',`item_${made+1} = ${call({name:short(cur[1]),price:cur[3],qty})}`,{cls:['CartItem'],obj:[`item_${made+1}`],ic:'smartphone'}):''};
 const call=c=>`CartItem(${B.repr(c.name).replace(/^'(.*)'$/,(m,s)=>s.includes('"')?m:`"${s.replace(/\\'/g,"'")}"`)}, ${c.price}${c.qty===1?'':`, ${c.qty}`})`;
 const build=(c,line)=>{const E={n:c.n},S=co('self'),L=line||`${c.n} = ${call(c)}`;tr.set(CLS+'\n\n'+L,{obj:[c.n]});
  tr.play([{n:10,say:'Python makes a new, empty CartItem.',f:()=>obj(E,'','self, just made')},{n:2,say:`__init__ starts by itself. ${co('qty')} is ${B.ret(c.qty)}${c.def?', the default, because none was given':''}.`,f:()=>obj(E,'','self')},{n:3,say:`The name goes into ${S}, so the object keeps it.`,f:()=>obj({n:c.n,name:c.name},'name','self')},{n:4,say:'Then the price.',f:()=>obj({n:c.n,name:c.name,price:c.price},'price','self')},{n:5,say:'Then the quantity.',f:()=>obj({n:c.n,name:c.name,price:c.price,qty:c.qty},'qty','self')},{n:10,say:`Finished. ${co(c.n,{obj:[c.n]})} is the name of the filled object.`,f:()=>obj({n:c.n,name:c.name,price:c.price,qty:c.qty},'')}])};
 const add=()=>{const x=cur,old=cart.find(c=>c.id===x[0]);
  if(old){old.qty+=qty;ev={n:old.n,say:'Already in the cart, so no new object. The one you have changes',line:`${old.n}.qty = ${old.n}.qty + ${qty}`,ic:'plus'};tr.set(CLS+`\n\n${ev.line}`,{obj:[old.n]});tr.play([{n:10,say:`__init__ does not run again. Only ${co('qty')} moves, to ${B.ret(old.qty)}.`,f:()=>obj(old,'qty')}],{at:0})}
  else{const c={n:`item_${++made}`,id:x[0],full:x[1],name:short(x[1]),price:x[3],qty,def:qty===1};cart.push(c);ev={n:c.n,say:'You tapped Add to cart, so one object was made',line:`${c.n} = ${call(c)}`,ic:'shopping-cart'};build(c)}
  B.toast(phone,'Added to cart');$('#cc',phone).textContent=units();const b=$('#cc',phone);b.classList.remove('pop0');void b.offsetWidth;b.classList.add('pop0');head();list()};
 const change=(c,d)=>{if(c.qty+d<1)return drop(c);c.qty+=d;ev={n:c.n,say:d>0?'One more of the same thing. No new object':'One less of the same thing',line:`${c.n}.qty = ${c.qty}`,ic:d>0?'plus':'minus'};tr.set(CLS+`\n\n${ev.line}`,{obj:[c.n]});tr.play([{n:10,say:`Only ${co('qty')} changes. total() will use the new value next time.`,f:()=>obj(c,'qty')}],{at:0});draw(1);head();list()};
 const drop=c=>{cart=cart.filter(x=>x!==c);ev={n:c.n,say:'Taken out of the cart',line:`cart.remove(${c.n})`,ic:'trash'};tr.set(CLS+`\n\ncart.remove(${c.n})`,{obj:[c.n]});tr.play([{n:10,say:'The list no longer holds it.',f:()=>obj(null)}],{at:0});draw(1);head();list()};
 phone.addEventListener('click',e=>{const q=e.target.closest('button');if(!q||!P.length)return;const D=q.dataset,a=q.closest('[data-n]'),c=a&&cart.find(x=>x.n===a.dataset.n);
  if('add'in D)return add();if('order'in D)return B.toast(phone,'This is a lesson, so nothing was ordered.');
  if(D.q){const n=c.n;change(c,+D.q);$(`[data-n="${n}"] [data-q="${D.q}"]`,phone)?.focus({preventScroll:true});return}if('del'in D)return drop(c);
  if(D.id){cur=by(+D.id);qty=1;ev=null;seen=[cur[0],...seen.filter(i=>i!==cur[0])].slice(0,12);turn('page');head();$('#page h3',phone)?.focus({preventScroll:true})}
  if(D.dep){dep=D.dep;find='';$('#as',phone).value='';turn('find')}
  if('wish'in D){const i=cur[0];wish.has(i)?wish.delete(i):wish.add(i);q.setAttribute('aria-pressed',wish.has(i));B.toast(phone,wish.has(i)?'Added to your Wish List':'Removed from your Wish List')}
  if(D.nav){dep=find='';$('#as',phone).value='';turn({Home:'shop',Cart:'cart',Menu:'menu',You:'you'}[D.nav])}});
 phone.addEventListener('input',e=>{if(e.target.id==='as'){find=e.target.value;dep='';turn(find.trim()?'find':'shop')}});
 phone.addEventListener('change',e=>{if(e.target.id==='qs'){qty=+e.target.value;ev=null;head()}});
 /* made by hand: the line is written as you type, and a missing value gives Python's own error */
 const mk=$('#mk',w),read=()=>{const n=mk.n.value.trim(),p=mk.p.value.trim(),q=mk.q.value.trim(),num=t=>/^\d+$/.test(t)&&+t>0,N=n?B.repr(n).replace(/^'([^"]*)'$/,(m,s)=>`"${s.replace(/\\'/g,"'")}"`):'';const pos=n&&(p||!q),args=pos?[N,p,q].filter(Boolean):[n&&`name=${N}`,p&&`price=${p}`,q&&`qty=${q}`].filter(Boolean),miss=[!n&&"'name'",!p&&"'price'"].filter(Boolean);return{n,p,q,line:`item_${made+1} = CartItem(${args.join(', ')})`,miss,bad:p&&!num(p)?'price':q&&!num(q)?'qty':''}};
 const line=()=>{$('#ln',w).innerHTML=B.src(read().line,{cls:['CartItem'],obj:[`item_${made+1}`],copy:0})};
 mk.oninput=()=>{line();$('#mg',w).innerHTML=''};
 mk.onsubmit=e=>{e.preventDefault();const r=read(),g=$('#mg',w);if(r.bad){g.innerHTML=`<p>Give ${r.bad} a whole number above 0.</p>`;return}
  if(r.miss.length){g.innerHTML=`${B.ret(`TypeError: CartItem.__init__() missing ${r.miss.length} required positional argument${r.miss.length>1?'s':''}: ${r.miss.join(' and ')}`,{raw:1,err:1})}<p>This is Python's own message. ${r.miss.length>1?'Neither name nor price has':`${r.miss[0].replace(/'/g,'')} has no`} ${r.miss.length>1?'a default':'default'}, so no object is kept. qty can be left out because it says qty=1.</p>`;return}
  const c={n:`item_${++made}`,name:r.n,price:+r.p,qty:r.q?+r.q:1,def:!r.q};cart.push(c);ev={n:c.n,say:'You made this one by hand, and the phone has it in the cart',line:r.line,ic:'square-plus'};g.innerHTML='';build(c,r.line);turn('cart');head();list();line();$('.trc',w).scrollIntoView({block:'nearest',behavior:B.quiet()?'auto':'smooth'})};
 list();line();
 B.load('data/products.js').then(()=>{if(dead)return;P=window.PRODUCTS;cur=by(143);draw();head()},()=>w.innerHTML=B.offline);
 return()=>{dead=true;tr.stop();tm.forEach(clearTimeout)}}};
})();
