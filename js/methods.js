/* Methods. Every tap on a post calls one, and its lines run one after another. */
(function(){
const{$,$$,esc,ic,co}=B;
const CODE=`class Post:
    def like(self):
        if self.liked:
            self.liked = False
            self.likes = self.likes - 1
        else:
            self.liked = True
            self.likes = self.likes + 1

    def comment(self, who, text):
        self.comments.append((who, text))

    def save(self):
        self.saved = not self.saved

    def share(self, friend):
        self.shares = self.shares + 1
        return f"Sent to {friend}"`;
LAB.methods={name:'Methods',html:()=>`${B.lead('Methods','A method is a function that lives in a class. Like, comment, save or share a post, and watch the lines of that method run on that one object.',[['What it is','Something an object can do. Attributes are what it knows.'],['How it is written',`${co('def like(self):')} inside the class. You call it on an object: ${co('post_1.like()',{obj:['post_1']})}.`],['What self means',`The object before the dot. In ${co('post_1.like()',{obj:['post_1']})}, self is post_1.`]])}
${B.bench(B.igPhone())}
${B.sec('Function or method?','Both start with def. The difference is where it lives and how you call it.',`<div class="kinds k2"><div><h3>Function</h3><p>Lives on its own. You hand it what it needs.</p>${B.src(`def add_like(likes):\n    return likes + 1\n\nlikes = 5021\nlikes = add_like(likes)\nprint(likes)`,{copy:0})}<div class="out0">5022</div></div><div><h3>Method</h3><p>Lives in a class. It already has the object, as self.</p>${B.src(`class Post:\n    likes = 5021\n\n    def like(self):\n        self.likes = self.likes + 1\n\npost_1 = Post()\npost_1.like()\nprint(post_1.likes)`,{copy:0})}<div class="out0">5022</div></div></div>`)}
${B.run('Three kinds of method','Most methods work on one object. A few work on the class, and a few need neither. Run this, then call each one yourself.','methods',`class Post:
    made = 0                                # shared by every post

    def __init__(self, caption):
        self.caption = caption
        Post.made = Post.made + 1

    def shout(self):                        # instance method: needs one object
        return self.caption.upper()

    @classmethod
    def how_many(cls):                      # class method: needs the class
        return f"{cls.made} posts so far"

    @staticmethod
    def fits(text):                         # static method: needs neither
        return len(text) <= 2200

post_1 = Post("Crispy at the edges")
post_2 = Post("Not sharing this one")

print(post_1.shout())
print(Post.how_many())
print(Post.fits("Hello"))`)}
${B.quizBox('methods',[
 {ask:'What does this print?',code:`class Post:\n    likes = 0\n\n    def like(self):\n        self.likes = self.likes + 1\n\na = Post()\nb = Post()\na.like()\na.like()\nprint(a.likes, b.likes)`,opts:['2 0','2 2','1 1','0 0'],why:'Both calls had a before the dot, so self was a each time. b was never touched.'},
 {ask:'In b.like(), what is self?',words:1,opts:['b','a','The class Post','Nothing, it is only a word'],why:'self is the object before the dot. Python passes it in for you.'},
 {ask:'What does this print?',code:`class Post:\n    def share(self, friend):\n        return f"Sent to {friend}"\n\na = Post()\nprint(a.share("Anu"))`,opts:['Sent to Anu','Sent to friend','Anu','None'],why:'"Anu" goes into friend, and return hands the text back to print.'},
 {ask:'What does this print?',code:`class Post:\n    liked = False\n\n    def like(self):\n        self.liked = True\n\na = Post()\nprint(a.like())`,opts:['None','True','False','Error'],why:'like() changes the object but returns nothing, and a method with no return gives back None.'},
 {ask:'What happens here?',code:`class Post:\n    def like():\n        print("Liked")\n\na = Post()\na.like()`,opts:['TypeError: Post.like() takes 0 positional arguments but 1 was given','Liked','None','Nothing at all'],why:'Python still passes the object in. The method has no self to receive it, so it stops.'}])}`,
run(el){const w=$('#w',el),phone=$('#igapp',el);let ig,dead=false,tr=null,ev=null,mem=null,hot='';
 const ROW=['likes','liked','saved','shares','comments'],snap=p=>({likes:p.likes,liked:p.liked,saved:p.saved,shares:p.shares,comments:p.comments.map(c=>c.slice())});
 const obj=()=>{const i=ig.sel,s=mem||snap(ig.P[i]);$('#ob',w).innerHTML=B.card(ig.name(i),'Post',ROW.map(k=>[k,k==='comments'?{raw:s.comments.length?`[${s.comments.slice(0,2).map(([a,b])=>`('${a}', ${B.repr(b)})`).join(', ')}${s.comments.length>2?', ...':''}]`:'[]'}:s[k],k===hot?'hot':'']),{sub:'self, right now'})};
 const top=()=>{const n=ig.name(ig.sel),o={cls:['Post'],obj:[n]};$('#ev',w).innerHTML=ev?B.now(ev.say,ev.line,{...o,ic:ev.ic,...(ev.ret!==undefined&&ev.done?{ret:ev.ret}:{})}):B.now('Tap the heart, the bubble, the arrow or the bookmark',`${n}.like()`,o)};
 const act=(k,i,x)=>{if(k==='new'){ev=null;mem=null;hot='';return all()}const p=ig.P[i],n=ig.name(i),A=snap(p),Z=snap(p);
  if(k==='like'){Z.liked=!x;Z.likes+=x?-1:1}if(k==='save')Z.saved=!x;if(k==='share')Z.shares--;if(k==='comment')Z.comments.shift();
  const at=(s,h)=>()=>{mem=s;hot=h||'';obj()},S=co(n,{obj:[n]}),mid=k==='like'?{...Z,liked:x}:A;
  const T={like:{say:x?'You liked this post':'You took your like back',ic:'heart',line:`${n}.like()`,st:[{n:2,say:`self is ${S}. The method starts.`,f:at(Z)},{n:3,say:`Is ${co('self.liked')} true? It is ${B.ret(Z.liked)}`,f:at(Z)},...(x?[{n:7,say:`So the else part runs. ${co('liked')} becomes True.`,f:at(mid,'liked')},{n:8,say:`${Z.likes} + 1 = ${A.likes}`,f:at(A,'likes')}]:[{n:4,say:`So this part runs. ${co('liked')} becomes False.`,f:at(mid,'liked')},{n:5,say:`${Z.likes} − 1 = ${A.likes}`,f:at(A,'likes')}])]},
   comment:{say:'You posted a comment',ic:'message-circle',line:`${n}.comment("${ig.ME}", ${JSON.stringify(x)})`,st:[{n:10,say:`Two arguments arrive. ${co('who')} is your account and ${co('text')} is what you typed.`,f:at(Z)},{n:11,say:'Both go to the end of the list of comments.',f:at(A,'comments')}]},
   save:{say:x?'You saved this post':'You removed it from saved',ic:'bookmark',line:`${n}.save()`,st:[{n:13,say:`self is ${S}.`,f:at(Z)},{n:14,say:`not ${B.repr(Z.saved)} is ${B.repr(A.saved)}. One line switches it on and off.`,f:at(A,'saved')}]},
   share:{say:`You sent this post to ${x}`,ic:'send',line:`${n}.share("${x}")`,ret:`Sent to ${x}`,st:[{n:16,say:`${co('friend')} is ${co(`"${x}"`)}.`,f:at(Z)},{n:17,say:`${Z.shares} + 1 = ${A.shares}`,f:at(A,'shares')},{n:18,say:'return hands this text back to the app, and the app shows it.',f(){at(A)();ev.done=1;top()}}]}}[k];
  if(ig.sel!==i)ig.sel=i;ev=T;top();btns();tr.play(T.st)};
 const btns=()=>{const p=ig.P[ig.sel],n=ig.name(ig.sel);$('#bt0',w).innerHTML=[['like','heart',p.liked?'like() again':'like()'],['comment','message-circle','comment()'],['save','bookmark','save()'],['share','send','share()']].map(([k,i,t])=>`<button class="b2" data-m="${k}" aria-label="Call ${n}.${t}">${ic(i)}<code>${t}</code></button>`).join('')};
 const all=()=>{top();obj();btns();tr.set(CODE)};
 w.innerHTML=`<div id="ev"></div><div id="tr"></div><div id="ob"></div><h3>Call one yourself</h3><div class="bt0" id="bt0"></div><p class="q0">The buttons do exactly what the phone does. Tapping a heart is a method call with a nicer face.</p><h3>What self really is</h3><div class="asks" id="sf"></div>`;
 tr=B.tracer($('#tr',w),CODE,{cls:['Post'],idle:'The lines of each method light up here as they run.'});
 const self=()=>{const n=ig.name(ig.sel),o={cls:['Post'],obj:[n]};$('#sf',w).innerHTML=`<div><code>${B.hl(`${n}.like()`,o)}</code><small>What you write. The object goes before the dot.</small></div><div><code>${B.hl(`Post.like(${n})`,o)}</code><small>What Python does with it. The object goes in as the first argument, and that is self.</small></div>`};
 w.addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(!b||!ig)return;const k=b.dataset.m,i=ig.sel;if(!$(`.i-post[data-i="${i}"]`,phone))ig.goto(i);if(k==='like')ig.like(i);if(k==='save')ig.save(i);if(k==='share')ig.share(i,['Anu','Rahul','Priya'][ig.P[i].shares%3]);if(k==='comment')ig.comment(i,['So good','Where is this?','Saving this one'][ig.P[i].comments.length%3]);$(`[data-m="${k}"]`,w)?.focus({preventScroll:true})});
 B.insta(phone,{see(i){ev=null;mem=null;hot='';tr.stop();all();self()},act}).then(x=>{if(dead)return x.off();ig=x;ig.show('home')},()=>w.innerHTML=B.offline);
 return()=>{dead=true;tr.stop();ig?.off()}}};
})();
