/* The bank app, used twice. Encapsulation: the balance can only be reached through methods. Abstraction: one Pay button, the steps hidden behind it. */
(function(){
const{$,$$,esc,ic,inr,co,hash}=B;
const PIN='2580',START=84216;
const PPL=[['Amma','amma.home',2000,'#a3476b'],['Anu','anu.shuttles',450,'#7c3aed'],['Rahul','rahul.cuts',800,'#1d5fbf'],['Priya','priya.eats',350,'#b45309'],['Divya','divya.paws',1200,'#0f7d58'],['House owner','owner.tnagar',14000,'#475569'],['Milk, Ravi anna','ravi.milk',620,'#0e7490'],['Gym','fit.tnagar',1500,'#be123c']];
const PAST=[['Priya','UPI',-350],['Metro card','Card',-500],['Salary','NEFT',62000],['Murugan Tea Stall','UPI',-85],['Electricity board','Net banking',-1840],['Rahul','UPI',800],['Book shop','Card',-649],['Amma','UPI',-2000],['Interest','Savings',312],['House owner','UPI',-14000]];
/* what each way of paying does behind the button */
const WAY=[['UPI','UPI','qr-code',['Find the bank behind the UPI ID','Check the UPI PIN','Move the money between two banks'],'From savings XX 4821'],['Card','Credit card','credit-card',['Read the card number and expiry','Ask the card company for approval','Send a one-time code and check it'],'Ends in 7702'],['NetBanking','Net banking','landmark',['Open the bank’s own website','Check the user name and password','Come back to the shop with a yes or no'],'Axis Bank'],['Wallet','Wallet','wallet',['Check the wallet has enough','Take the amount off the wallet','Tell the shop it is paid'],'₹1,200 inside']];
const EXTRA=['Gold','Gold points','star',['Look up today’s gold price','Work out how many points that is','Take the points off your account'],'A class added later'];
B.PAYWAYS=[...WAY,EXTRA];
const bot=[['home','house','Home'],['to','send','Pay'],['scan','qr-code','Scan'],['list','receipt','Statement'],['me','user','Profile']];
/* the app itself. on.ran(what, info) is told about every method the app calls */
B.bankPhone=()=>B.phone('<div class="x-app" id="xa"></div>','bk','bkapp');
const bank=(phone,on={})=>{const app=$('#xa',phone),tm=[];let dead=false;const S={v:'home',bal:START,show:false,to:null,amt:'',pin:'',then:null,q:'',way:0,gold:false,past:PAST.map(x=>x.slice()),res:null,bill:240};
 const rs=n=>inr(n),later=(f,t)=>tm.push(setTimeout(()=>dead||f(),t)),av=p=>`<i class="x-av" style="background:${p[3]}">${p[0][0]}</i>`;
 const top=(t,b)=>`<header class="x-bk"><button data-v="${b}" aria-label="Back">${ic('arrow-left')}</button>${t}</header>`,nav=()=>`<nav class="x-tb" aria-label="Bank">${bot.map(([k,i,n])=>`<button data-v="${k}" class="${k==='scan'?'x-sc':''}" ${k===S.v?'aria-current="page"':''}><i>${ic(i)}</i>${n}</button>`).join('')}</nav>`;
 const keys=k=>`<div class="x-kp">${['1','2','3','4','5','6','7','8','9','00','0','<'].map(c=>`<button data-${k}="${c}" aria-label="${c==='<'?'Delete':c}" ${k==='pk'&&c==='00'?'disabled':''}>${c==='<'?ic('corner-up-left'):k==='pk'&&c==='00'?'':c}</button>`).join('')}</div>`;
 const entry=([n,v,a])=>`<div class="x-en"><i>${ic(a>0?'arrow-down-left':'arrow-up-right')}</i><span><b>${esc(n)}</b><small>${v}</small></span><em class="${a>0?'x-in':''}">${a>0?'+ ':'− '}${rs(Math.abs(a))}</em></div>`;
 const V={
  home:()=>`<div class="scr"><div class="x-hd"><span class="x-lo"><img src="assets/logos/axis-glyph.svg" alt=""></span><p>Good morning<b>Kavya</b></p><button data-t="No new messages" aria-label="Messages">${ic('bell')}</button></div>
  <section class="x-cd x-ba"><p>Savings account<span>XX 4821</span></p><div>${S.show?rs(S.bal):'₹ ••••••'}<button data-eye aria-label="${S.show?'Hide':'Show'} balance">${ic(S.show?'eye-off':'eye')}</button></div><footer><button data-add>Add money</button><button data-v="to">Send money</button></footer></section>
  <section class="x-cd x-gr">${[['scan-line','Scan and pay','scan'],['contact','Pay contacts','to'],['landmark','Add money','add'],['receipt','Statement','list'],['qr-code','Pay a bill','bill'],['credit-card','Cards',''],['chart-pie','Spends',''],['shield-check','Safety','']].map(([i,t,v])=>`<button ${v==='add'?'data-add':v?`data-v="${v}"`:`data-t="${t} is not part of this lesson"`}><i>${ic(i)}</i>${t}</button>`).join('')}</section>
  <section class="x-cd"><h4>Pay again</h4><div class="x-pp">${PPL.slice(0,6).map((p,i)=>`<button data-p="${i}">${av(p)}${p[0]}</button>`).join('')}</div></section>
  <section class="x-cd"><h4>Latest payments</h4>${S.past.slice(0,4).map(entry).join('')}</section><p class="x-no">A teaching screen with made-up money. Never type a real PIN here.</p></div>${nav()}`,
  to:()=>`${top('Send money','home')}<div class="scr"><label class="x-se">${ic('search')}<input id="xq" placeholder="Name or UPI ID" aria-label="Search people" autocomplete="off"></label><div id="xl">${people('')}</div></div>${nav()}`,
  amt:()=>{const p=S.to,a=+S.amt||0;return`${top(p?'Send money':'Add money',p?'to':'home')}<div class="x-am">${p?av(p):`<i class="x-av">${ic('landmark')}</i>`}<h4>${p?esc(p[0]):'Into savings XX 4821'}</h4><small>${p?p[1]+'@demo':'From your salary account'}</small><strong class="${S.amt?'':'x-z'}">₹${S.amt?Number(S.amt).toLocaleString('en-IN'):'0'}</strong><div class="x-gs">${(p?[p[2],p[2]*2,100000]:[500,5000,20000]).map(v=>`<button data-am="${v}">${rs(v)}</button>`).join('')}</div></div><div class="x-bt"><button class="x-pb" data-ok>${p?'Send':'Add'} ${rs(a)}</button>${keys('k')}</div>`},
  pin:()=>`<header class="x-bk x-pl"><button data-cancel aria-label="Cancel">${ic('x')}</button>${S.then.t}</header><div class="x-am"><i class="x-av">${ic('lock')}</i><h4>Enter the 4-digit PIN</h4><small>The PIN in this lesson is ${PIN}. Try a wrong one too.</small><div class="x-dt">${[0,1,2,3].map(i=>`<i class="${i<S.pin.length?'x-f':''}"></i>`).join('')}</div></div><div class="x-bt">${keys('pk')}</div>`,
  res:()=>`<div class="x-dn ${S.res.ok?'':'x-bad'}"><i>${ic(S.res.ok?'check':'x')}</i><h4>${S.res.t}</h4>${S.res.a?`<strong>${rs(S.res.a)}</strong>`:''}<p>${S.res.s}</p><button class="x-pb" data-v="home">Done</button></div>`,
  list:()=>`${top('Statement','home')}<div class="scr x-ls">${S.past.map(entry).join('')}</div>${nav()}`,
  me:()=>`${top('Profile','home')}<div class="scr"><section class="x-cd x-me"><i class="x-av">K</i><h4>Kavya</h4><p>T. Nagar branch, Chennai</p></section><section class="x-cd">${[['shield-check','PIN','Hidden, even from this screen'],['credit-card','Cards','One active'],['languages','Language','English']].map(([i,a,b])=>`<div class="x-en"><i>${ic(i)}</i><span><b>${a}</b><small>${b}</small></span></div>`).join('')}</section></div>${nav()}`,
  scan:()=>`<div class="x-qr"><button data-v="home" aria-label="Close">${ic('x')}</button><p>Point at any QR code</p><div>${ic('qr-code')}</div><button class="x-pb" data-v="bill">Scan the tea stall’s code</button></div>`,
  bill:()=>{const W=S.gold?[...WAY,EXTRA]:WAY;return`${top('Pay a bill','home')}<div class="scr"><section class="x-cd x-bi"><i class="x-av" style="background:#8a5a12">M</i><h4>Murugan Tea Stall</h4><p>Six teas, four vadas</p><strong>${rs(S.bill)}</strong></section><section class="x-cd"><h4>Pay with</h4>${W.map((x,i)=>`<label class="x-wy"><i>${ic(x[2])}</i><span><b>${x[1]}</b><small>${x[4]}</small></span><input type="radio" name="xw" value="${i}" ${i===S.way?'checked':''}></label>`).join('')}</section></div><div class="x-bt"><button class="x-pb" data-pay>Pay ${rs(S.bill)}</button></div>`},
  wait:()=>`<div class="x-dn"><u></u><h4>Paying ${rs(S.bill)}</h4><p>Please wait. Do not press back.</p></div>`};
 const people=q=>PPL.map((p,i)=>[p,i]).filter(([p])=>(p[0]+p[1]).toLowerCase().includes(q)).map(([p,i])=>`<button class="x-en" data-p="${i}">${av(p)}<span><b>${p[0]}</b><small>${p[1]}@demo</small></span></button>`).join('')||'<p class="x-no">Nobody by that name. Try Anu or Amma.</p>';
 const go=(v,keep)=>{const y=keep&&$('.scr',app)?.scrollTop;S.v=v;app.innerHTML=V[v]();app.dataset.v=v;if(y)$('.scr',app).scrollTop=y};
 const ask=(t,f,back)=>{S.pin='';S.then={t,f,back};go('pin')};
 const done=r=>{S.res=r;go('res')};
 /* the three methods, exactly as the Python class has them */
 const A={check(pin){const ok=pin===PIN,ret=ok?S.bal:'Wrong PIN';on.ran?.('check',{pin,ok,ret});return ret},
  deposit(a){if(a<=0){on.ran?.('deposit',{a,ok:false,ret:'Enter an amount above zero',was:S.bal});return'Enter an amount above zero'}const was=S.bal;S.bal+=a;S.past.unshift(['Added by you','From salary account',a]);on.ran?.('deposit',{a,ok:true,ret:'Deposited',was});return'Deposited'},
  send(a,pin,p){const was=S.bal,ret=pin!==PIN?'Wrong PIN':a>S.bal?'Not enough balance':'Sent';if(ret==='Sent'){S.bal-=a;S.past.unshift([p[0],'UPI',-a])}on.ran?.('send',{a,pin,ok:ret==='Sent',ret,was,to:p[0]});return ret}};
 const typed=k=>{if(k==='<')S.pin=S.pin.slice(0,-1);else if(S.pin.length<4)S.pin+=k;$$('.x-dt i',app).forEach((d,i)=>d.classList.toggle('x-f',i<S.pin.length));if(S.pin.length===4){const f=S.then.f,p=S.pin;later(()=>S.v==='pin'&&f(p),180)}};
 phone.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const D=b.dataset;
  if(D.t)B.toast(phone,D.t);
  if('eye'in D){if(S.show){S.show=false;go('home',1)}else ask('Check balance',p=>{const r=A.check(p);if(r==='Wrong PIN'){go('home');B.toast(phone,'Wrong PIN. The balance stays hidden')}else{S.show=true;go('home')}},'home')}
  if('add'in D){S.to=null;S.amt='';go('amt')}
  if(D.p!==undefined){S.to=PPL[+D.p];S.amt='';go('amt')}
  if(D.v){if(D.v==='bill'&&on.view)on.view('bill');go(D.v);$('.x-tb [aria-current]',app)?.focus({preventScroll:true})}
  if(D.k){S.amt=D.k==='<'?S.amt.slice(0,-1):S.amt.length<6?(S.amt+D.k).replace(/^0+(?=\d)/,''):S.amt;const k=D.k;go('amt');$(`[data-k="${k}"]`,app)?.focus({preventScroll:true})}
  if(D.am){S.amt=D.am;go('amt');$(`[data-am="${D.am}"]`,app)?.focus({preventScroll:true})}
  if(D.pk)typed(D.pk);if('cancel'in D)go(S.then.back||'home');
  if('ok'in D){const a=+S.amt||0,p=S.to;if(!p){const r=A.deposit(a);r==='Deposited'?done({ok:1,t:'Money added',a,s:'Your balance has gone up.'}):done({ok:0,t:'Nothing was added',s:r+'.'})}
   else ask(`Send ${rs(a)} to ${p[0]}`,x=>{const r=A.send(a,x,p);r==='Sent'?done({ok:1,t:'Payment successful',a,s:`Sent to ${p[0]}`}):done({ok:0,t:'Payment stopped',a,s:r+'. Nothing left your account.'})},'amt')}
  if('pay'in D){on.pay?.(S.way);go('wait')}});
 phone.addEventListener('input',e=>{if(e.target.id==='xq')$('#xl',app).innerHTML=people(e.target.value.trim().toLowerCase());if(e.target.name==='xw'){S.way=+e.target.value;on.way?.(S.way)}});
 phone.addEventListener('keydown',e=>{if(S.v==='pin'&&/^\d$/.test(e.key))typed(e.key);if(S.v==='pin'&&e.key==='Backspace')typed('<')});
 go('home');return{S,A,go,done,off(){dead=true;tm.forEach(clearTimeout)}}};

/* ------------------------------ encapsulation ------------------------------ */
const ACC=`class BankAccount:
    def __init__(self, owner, balance, pin):
        self.owner = owner            # public
        self._branch = "T. Nagar"     # protected
        self.__balance = balance      # private
        self.__pin = pin              # private

    def check_balance(self, pin):
        if pin != self.__pin:
            return "Wrong PIN"
        return self.__balance

    def deposit(self, amount):
        if amount <= 0:
            return "Enter an amount above zero"
        self.__balance = self.__balance + amount
        return "Deposited"

    def send(self, amount, pin):
        if pin != self.__pin:
            return "Wrong PIN"
        if amount > self.__balance:
            return "Not enough balance"
        self.__balance = self.__balance - amount
        return "Sent"`;
B.ACCOUNT=ACC;
LAB.encapsulation={name:'Encapsulation',html:()=>`${B.lead('Encapsulation','Your balance is not a number anyone can edit. It sits inside the account object, and the only way to it is through methods that check first. Try the eye, add money, send money.',[['What it is','Data and the methods that look after it, kept together, with the important data out of reach.'],['How it is written',`${co('self.__balance')} with two underscores at the front makes it private.`],['Why it helps','No code outside the class can set a balance of minus one crore by mistake.']])}
${B.bench(B.bankPhone())}
${B.sec('Three levels, and what Python does about each','Java has the words public, protected and private. Python uses underscores.',`<div class="kinds"><div><h3>Public</h3><p>No underscore. Read it and change it from anywhere.</p>${B.src(`self.owner = "Kavya"`,{copy:0})}<p>Python allows everything.</p></div><div><h3>Protected</h3><p>One underscore. For this class and its children. Please do not touch it from outside.</p>${B.src(`self._branch = "T. Nagar"`,{copy:0})}<p>Python allows it. The underscore is a request, not a lock.</p></div><div><h3>Private</h3><p>Two underscores. Only for the class itself.</p>${B.src(`self.__balance = 84216`,{copy:0})}<p>Python renames it to _BankAccount__balance, so the short name fails from outside.</p></div></div>`)}
${B.sec('A value with a guard: @property','Sometimes a value should look simple from outside but still be checked. A property runs a method when you read it, and another when you set it.',B.play('property',`class BankAccount:
    def __init__(self):
        self.__limit = 50000

    @property
    def limit(self):                 # runs when you read account.limit
        return self.__limit

    @limit.setter
    def limit(self, value):          # runs when you write account.limit = ...
        if not 0 <= value <= 100000:
            raise ValueError("The limit must be from 0 to 100000")
        self.__limit = value

account = BankAccount()
print(account.limit)

account.limit = 75000
print(account.limit)

try:
    account.limit = -500
except ValueError as error:
    print("Refused:", error)

print(account.limit)`))}
${B.uses('Keep in mind',[['Getters and setters','A method that reads a private value is a getter, like check_balance. One that changes it after a check is a setter.'],['Private is not secret','Anyone who types _BankAccount__balance can still get in. It stops accidents, not attackers. Real banks keep the balance on their own computers.'],['Do not hide everything','Start with public. Make a value private when a wrong value in it would break something.']])}
${B.quizBox('encapsulation',[
 {ask:'What happens here?',code:`class Account:\n    def __init__(self):\n        self.__balance = 500\n\na = Account()\nprint(a.__balance)`,opts:["AttributeError: 'Account' object has no attribute '__balance'",'500','None','0'],why:'Python renamed it to _Account__balance. There is nothing called __balance from outside.'},
 {ask:'What does this print?',code:`class Account:\n    def __init__(self):\n        self.__balance = 500\n\n    def show(self):\n        return self.__balance\n\na = Account()\na.__balance = 9999\nprint(a.show())`,opts:['500','9999','None','Error'],why:'The line from outside made a new attribute beside the real one. Inside the class, __balance still means the private one.'},
 {ask:'What does this print?',code:`class Account:\n    def __init__(self):\n        self._branch = "Adyar"\n\na = Account()\nprint(a._branch)`,opts:['Adyar','None','AttributeError','_branch'],why:'One underscore is only a request between programmers. Python does not stop you.'},
 {ask:'What does this print?',code:`class Account:\n    def __init__(self):\n        self.__balance = 500\n\n    def deposit(self, n):\n        if n > 0:\n            self.__balance += n\n        return self.__balance\n\nprint(Account().deposit(-200))`,opts:['500','300','700','-200'],why:'The method checks first. A negative amount is ignored, so the balance stays at 500.'},
 {ask:'Which is the best reason to make an attribute private?',words:1,opts:['A wrong value in it would break things','It makes the program faster','It saves memory','It hides the code from hackers'],why:'Encapsulation protects against mistakes in your own code. It is not a security feature.'}])}`,
run(el){const w=$('#w',el),phone=$('#bkapp',el);let open=false,tried=-1,ev=null,fake=null,hot='';const O={cls:['BankAccount'],obj:['account']};
 w.innerHTML=`<div id="ev"></div><div id="ob"></div><label class="sw0"><input type="checkbox" id="in0"><span><b>Look inside the object</b><small>Only you can see this. Code outside the class cannot.</small></span></label><div id="tr" class="rev"></div><h3>Try it from outside</h3><p class="q0">These lines are written outside the class. Which ones get through?</p><div class="asks" id="ls"></div>`;
 const tr=B.tracer($('#tr',w),ACC,{...O,idle:'Use the phone, and the method it calls runs here.'});
 const bal=()=>shown??bk.S.bal;let shown=null;
 const obj=()=>{const hid={html:'<span class="dots0">••••••</span>'};$('#ob',w).innerHTML=B.card('account','BankAccount',[['owner','Kavya','pu'],['_branch','T. Nagar','po'],['__balance',open?bal():hid,'pv '+(hot==='b'?'hot':'')],['__pin',open?PIN:hid,'pv '+(hot==='p'?'hot':'')],...(fake!==null?[['__balance',fake,'fk']]:[])],{c:'vault'})+(fake!==null?`<p class="q0 fk0">There are two now. The last row was made from outside, and no method ever reads it.</p>`:'')};
 const head=()=>$('#ev',w).innerHTML=ev?B.now(ev.say,ev.line,{...O,ic:ev.ic,...(ev.ret!==undefined?{ret:ev.ret}:{})}):B.now('The account behind this phone','account = BankAccount("Kavya", 84216, "2580")',{...O,ic:'landmark'});
 const ran=(k,x)=>{hot='';const S=(n,say,b,h)=>({n,say,f(){shown=b;hot=h||'';obj()}}),eq=x.pin===PIN,B0=x.was;
  if(k==='check'){ev={say:'You typed a PIN to see the balance',line:`account.check_balance("${x.pin}")`,ic:'eye',ret:x.ret};tr.play([S(9,eq?'The PIN matches, so the method carries on.':'The PIN does not match the private one.',null,'p'),eq?S(11,`Only now is the balance handed out: ${B.ret(x.ret)}`,null,'b'):S(10,`It stops here and returns ${B.ret('Wrong PIN')}. The balance never leaves the object.`,null)])}
  if(k==='deposit'){ev={say:'You added money',line:`account.deposit(${x.a})`,ic:'plus',ret:x.ret};tr.play(x.ok?[S(14,`Is ${x.a} zero or less? No.`,B0),S(16,`${B0} + ${x.a} = ${B0+x.a}`,B0+x.a,'b'),S(17,'The change was made inside, by the class itself.',null)]:[S(14,`Is ${x.a} zero or less? Yes.`,B0),S(15,'The method refuses, and the balance does not move.',null)])}
  if(k==='send'){ev={say:`You sent money to ${x.to}`,line:`account.send(${x.a}, "${x.pin}")`,ic:'send',ret:x.ret};tr.play([S(20,eq?'The PIN matches.':'The PIN does not match.',B0,'p'),...(!eq?[S(21,'It stops at the first check.',null)]:x.a>B0?[S(22,`Is ${x.a} more than ${B0}? Yes.`,B0,'b'),S(23,'It stops at the second check.',null)]:[S(22,`Is ${x.a} more than ${B0}? No.`,B0),S(24,`${B0} − ${x.a} = ${B0-x.a}`,B0-x.a,'b'),S(25,'Sent. Two checks passed before one number changed.',null)])])}
  head();list()};
 const T=[['account.owner',()=>({v:'Kavya',s:'Public. Anyone can read it, and that is fine.'})],['account._branch',()=>({v:'T. Nagar',s:'It works. One underscore says please leave this alone, but Python does not stop you.'})],['account.__balance',()=>({e:"AttributeError: 'BankAccount' object has no attribute '__balance'",s:'Two underscores. Python has renamed it, so from outside this name does not exist.'})],['account.__balance = 1000000',()=>{fake=1000000;return{v:{raw:'no error'},s:`It looks as if it worked. All it did was make a new, unrelated attribute. The real balance is still ${bk.S.bal}. Look at the card above.`}}],['account.check_balance("0000")',()=>({v:'Wrong PIN',s:'The front door, with the wrong key.'})],['account.check_balance("2580")',()=>({v:bk.S.bal,s:'The front door, with the right key. The method decides, so this is the way in that the class allows.'})],['account._BankAccount__balance',()=>({v:bk.S.bal,s:'The renamed attribute. Private in Python means hard to touch by accident. It is not a lock, so never use this in real code.'})]];
 const list=()=>{$('#ls',w).innerHTML=T.map(([q],i)=>{const r=tried===i?T[i][1]():null;return`<button data-q="${i}" aria-expanded="${!!r}"><code>${B.hl(q,O)}</code>${r?`${r.e?B.ret(r.e,{raw:1,err:1}):B.ret(r.v)}<small>${r.s}</small>`:'<span class="go0">Try it</span>'}</button>`}).join('')};
 const bk=bank(phone,{ran,view(){}});
 w.addEventListener('click',e=>{const b=e.target.closest('[data-q]');if(!b)return;const i=+b.dataset.q;tried=tried===i?-1:i;list();obj();$(`[data-q="${i}"]`,w).focus({preventScroll:true})});
 w.addEventListener('change',e=>{if(e.target.id==='in0'){open=e.target.checked;obj()}});
 head();obj();list();return()=>{tr.stop();bk.off()}}};

/* ------------------------------ abstraction ------------------------------ */
const py=x=>`class ${x[0]}(Payment):
    def pay(self, amount):
${x[3].map(s=>`        print("${s.replace(/’/g,"'")}")`).join('\n')}
        return self.receipt(amount)`;
const ABS=`from abc import ABC, abstractmethod

class Payment(ABC):
    @abstractmethod
    def pay(self, amount):
        pass

    def receipt(self, amount):
        return f"Paid {amount} by {type(self).__name__}"`;
B.PAYCODE=(x)=>`${ABS}\n\n${py(x)}`;
LAB.abstraction={name:'Abstraction',html:()=>`${B.lead('Abstraction','You press Pay. You never see the three things that happen behind it, and you do not need to. Choose a way to pay on the phone, then lift the lid.',[['What it is','Show what something does. Hide how it does it.'],['How it is written',`${co('class Payment(ABC):',{cls:['Payment','ABC']})} with ${co('@abstractmethod')} over the methods every child must write.`],['Why it helps','The shop only knows pay(). A new way to pay can be added without touching the shop.']])}
${B.bench(B.bankPhone())}
${B.run('Run it yourself','Write a class for cash. Leave out pay() first and see what Python says, then add it.','abstraction',`from abc import ABC, abstractmethod

class Payment(ABC):
    @abstractmethod
    def pay(self, amount):
        pass

    def receipt(self, amount):
        return f"Paid {amount} by {type(self).__name__}"

class UPI(Payment):
    def pay(self, amount):
        print("  checking the PIN")
        print("  moving the money")
        return self.receipt(amount)

class Card(Payment):
    def pay(self, amount):
        print("  asking the card company")
        print("  checking the one-time code")
        return self.receipt(amount)

def checkout(payment, amount):       # knows nothing about UPI or cards
    print(payment.pay(amount))

checkout(UPI(), 240)
checkout(Card(), 999)

try:
    Payment()
except TypeError as error:
    print(error)`)}
${B.sec('Easy to mix up','Both hide something. They hide different things, for different reasons.',`<div class="kinds k2"><div><h3>Encapsulation</h3><p>Hides data, so nobody can put a wrong value in it.</p>${B.src(`self.__balance = 84216`,{copy:0})}<p>The question it answers: who is allowed to change this?</p><p>In the bank app: the balance only moves through deposit() and send().</p></div><div><h3>Abstraction</h3><p>Hides steps, so nobody has to know them.</p>${B.src(`@abstractmethod\ndef pay(self, amount):\n    pass`,{copy:0})}<p>The question it answers: what can I do with this?</p><p>In the bank app: one Pay button, whichever way you pay.</p></div></div>`)}
${B.uses('Where you will meet it',[['Driving','You press the brake. You do not think about fluid, pads and discs, and the same pedal works in any car.'],['Python itself',`${co('sorted(marks)')} gives you a sorted list. Most people never learn which sorting method it uses.`],['Machine learning',`${co('model.fit(X, y)',{obj:['model']})} hides thousands of small steps behind one name.`]])}
${B.quizBox('abstraction',[
 {ask:'What happens here?',code:`from abc import ABC, abstractmethod\n\nclass Payment(ABC):\n    @abstractmethod\n    def pay(self):\n        pass\n\np = Payment()`,opts:["TypeError: Can't instantiate abstract class Payment without an implementation for abstract method 'pay'",'An empty Payment is made','None','AttributeError'],why:'An abstract class is an unfinished design. Python will not make an object from it.'},
 {ask:'What does this print?',code:`from abc import ABC, abstractmethod\n\nclass Payment(ABC):\n    @abstractmethod\n    def pay(self):\n        pass\n\nclass UPI(Payment):\n    def pay(self):\n        return "Paid"\n\nprint(UPI().pay())`,opts:['Paid','None','Error','pay'],why:'UPI wrote its own pay(), so the design is complete and an object can be made.'},
 {ask:'What happens here?',code:`from abc import ABC, abstractmethod\n\nclass Payment(ABC):\n    @abstractmethod\n    def pay(self):\n        pass\n\nclass Cash(Payment):\n    pass\n\nc = Cash()`,opts:["TypeError: Can't instantiate abstract class Cash without an implementation for abstract method 'pay'",'A Cash object is made','None','It fails only when you call pay()'],why:'Cash forgot pay(). Python catches it the moment you try to make the object.'},
 {ask:'What does this print?',code:`from abc import ABC, abstractmethod\n\nclass Shape(ABC):\n    @abstractmethod\n    def area(self):\n        pass\n\n    def about(self):\n        return f"Area is {self.area()}"\n\nclass Square(Shape):\n    def area(self):\n        return 9\n\nprint(Square().about())`,opts:['Area is 9','Area is None','Error','9'],why:'An abstract class can have finished methods too. about() was inherited, and it calls the child’s area().'},
 {ask:'You press a lift button and the lift comes. Which idea is that?',words:1,opts:['Abstraction','Inheritance','Constructor','Polymorphism'],why:'One simple button, with the motor, doors and safety checks hidden behind it.'}])}`,
run(el){const w=$('#w',el),phone=$('#bkapp',el);let lid=false,at=-1,tried=-1,ev=null,dead=false;const all=()=>bk.S.gold?B.PAYWAYS:WAY,way=()=>all()[bk.S.way],O=()=>({cls:['Payment','ABC',...B.PAYWAYS.map(x=>x[0]),'Cash'],obj:['payment']});
 w.innerHTML=`<div id="ev"></div><div class="lid0" id="ld"></div><div id="tr" class="rev"></div><label class="sw0"><input type="checkbox" id="gd"><span><b>Add a new way to pay</b><small>One new class with its own pay(). The Pay button does not change.</small></span></label><h3>Try to break the promise</h3><p class="q0">Payment is only a promise that every child will have pay(). Python holds each child to it.</p><div class="asks" id="ls"></div>`;
 const bk=bank(phone,{way(){ev=null;at=-1;tr.set(B.PAYCODE(way()),O());draw()},pay(){pay()},view(){ev=null;at=-1}});
 const tr=B.tracer($('#tr',w),B.PAYCODE(way()),{...O(),ms:1000,idle:'Press Pay on the phone.'});
 const draw=()=>{const x=way();$('#ev',w).innerHTML=ev?B.now(ev.say,ev.line,{...O(),ic:'mouse-pointer-2',...(ev.ret?{ret:ev.ret}:{})}):B.now('All the shop ever writes',`payment.pay(${bk.S.bill})`,{...O(),ic:'store'});
  $('#ld',w).innerHTML=`<div class="top0"><p>What you see</p><b>Pay ${inr(bk.S.bill)}</b><span>${x[1]}</span></div><button class="lift" aria-expanded="${lid}">${ic(lid?'chevron-up':'chevron-down')}${lid?'Close the lid':'Lift the lid'}</button><ol class="${lid?'':'shut'}" ${lid?'':'aria-hidden="true"'}>${x[3].map((s,i)=>`<li class="${i<at?'dn0':i===at?'go1':''}">${lid?s:''}</li>`).join('')}</ol>`;
  $('#ls',w).innerHTML=T.map(([q],i)=>{const r=tried===i?T[i][1]:null;return`<button data-q="${i}" aria-expanded="${!!r}"><code>${B.hl(q,O()).replace(/\n/g,'<br>').replace(/<br> {4}/g,'<br>&nbsp;&nbsp;&nbsp;&nbsp;')}</code>${r?`${r.e?B.ret(r.e,{raw:1,err:1}):B.ret(r.v)}<small>${r.s}</small>`:'<span class="go0">Try it</span>'}</button>`}).join('')};
 const T=[['Payment()',{e:"TypeError: Can't instantiate abstract class Payment without an implementation for abstract method 'pay'",s:'There is no such thing as a plain payment. It has to be some kind of payment.'}],['class Cash(Payment):\n    pass\n\nCash()',{e:"TypeError: Can't instantiate abstract class Cash without an implementation for abstract method 'pay'",s:'Cash forgot to write pay(). Python says so at once, not weeks later in front of a customer.'}],['isinstance(UPI(), Payment)',{v:true,s:'UPI kept the promise, so it counts as a Payment, and any code that takes a Payment will accept it.'}]];
 const pay=()=>{const x=way(),n=10,amt=bk.S.bill;ev={say:'You pressed Pay. One line ran',line:`payment.pay(${amt})`};at=-1;draw();
  tr.set(B.PAYCODE(x),O());const L=B.PAYCODE(x).split('\n'),a=L.findIndex(l=>l.startsWith('class '+x[0]))+1;
  tr.play([{n:a+1,say:`payment is a ${co(x[0],O())}, so its own pay() starts.`,f(){at=-1;draw()}},...x[3].map((s,i)=>({n:a+2+i,say:`${s}. The phone only says “Paying”.`,f(){at=i;draw()}})),{n:[a+5,8,9],say:'receipt() was written once, in Payment. Every child inherits it.',f(){at=3;ev={say:'You pressed Pay. One line ran',line:`payment.pay(${amt})`,ret:`Paid ${amt} by ${x[0]}`};draw();if(bk.S.v==='wait'){bk.S.bal-=x[0]==='UPI'||x[0]==='NetBanking'?amt:0;bk.S.past.unshift(['Murugan Tea Stall',x[1],-amt]);bk.done({ok:1,t:'Payment successful',a:amt,s:`Murugan Tea Stall, by ${x[1].toLowerCase().replace('upi','UPI')}`})}}}])};
 w.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.classList.contains('lift')){lid=!lid;draw();$('.lift',w).focus({preventScroll:true})}if(b.dataset.q!==undefined){const i=+b.dataset.q;tried=tried===i?-1:i;draw();$(`[data-q="${i}"]`,w).focus({preventScroll:true})}});
 w.addEventListener('change',e=>{if(e.target.id!=='gd')return;bk.S.gold=e.target.checked;bk.S.way=e.target.checked?4:0;ev=e.target.checked?{say:'One class was added. This line did not change',line:`payment.pay(${bk.S.bill})`}:null;at=-1;tr.set(B.PAYCODE(way()),O());bk.go('bill');$('.x-app .scr',phone).scrollTop=9999;draw()});
 bk.go('bill');draw();return()=>{dead=true;tr.stop();bk.off()}}};
})();
