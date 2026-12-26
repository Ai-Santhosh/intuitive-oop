/* Inheritance and its five types. Press a button on the TV and watch Python climb the family tree until it finds the method. */
(function(){
const{$,$$,esc,ic,co}=B;
/* made-up shows and games with our own photos. Films are real, and their pictures load from YouTube */
const SHOWS=[['Night Dosa','masala-dosa',2024,'A tawa that never cools, and the people who queue for it at 1 am.',6],['The Ooty Line','nilgiri-mountain-railway',2023,'One steam engine, one hill and a driver who will not retire.',8],['Stripes','bengal-tiger',2022,'A tigress raises three cubs in a shrinking forest.',5],['Reef','coral-reef',2024,'Twelve months under the water off the Andamans.',7],['Kolam','kolam',2023,'A street in Mylapore decides things by drawing on the floor.',6],['Dark Sky','orion-nebula',2021,'Amateur astronomers find something that should not be there.',9]];
const GAMES=[['Gully Cricket','cricket',2024,'Six balls, one broken window, no umpire.'],['Auto Rush','auto-rickshaw',2023,'Cross T. Nagar before the meter wins.'],['Pit Lane','formula-one',2024,'Change four tyres faster than the last person.']];
const PICK=[['Summit','mount-everest',2024,'You lead the climb. Every choice costs an hour of oxygen.'],['Last Metro','chennai-metro',2023,'The doors are closing. Stay on or step off?'],['Leopard Trail','snow-leopard',2022,'Follow the tracks, or wait where they end.']];
const FILMS0=['Vikram','Kaithi','Leo','Drishyam 2','Lucifer','Jailer','3 Idiots','Dangal','RRR'];
const TITLE=`class Title:
    def __init__(self, name, year):
        self.name = name
        self.year = year

    def play(self):
        return f"Playing {self.name}"

    def add_to_list(self):
        return f"{self.name} is in My List"`;
const MOVIE=`class Movie(Title):
    def trailer(self):
        return f"Trailer for {self.name}"`,SERIES=`class Series(Title):
    def next_episode(self):
        return f"{self.name}, next episode"`,GAME=`class Game(Title):
    def high_score(self):
        return f"Best score in {self.name}"`;
/* one entry for each type. tree: class name, how far across, which row. mro: the order Python looks in */
const T={
 single:{name:'Single',say:'One parent, one child. Movie gets everything Title has and adds a trailer.',code:`${TITLE}\n\n${MOVIE}`,tree:{Title:[.5,0],Movie:[.5,1]},up:[['Movie','Title']],cls:{film:'Movie'}},
 multilevel:{name:'Multilevel',say:'A parent, its child, and a child of that child. A limited series is a series, and a series is a title.',code:`${TITLE}\n\n${SERIES}\n\nclass LimitedSeries(Series):\n    def play_all(self):\n        return f"All of {self.name}, back to back"`,tree:{Title:[.5,0],Series:[.5,1],LimitedSeries:[.5,2]},up:[['Series','Title'],['LimitedSeries','Series']],cls:{show:'LimitedSeries'}},
 hierarchical:{name:'Hierarchical',say:'One parent, many children. Films, series and games all share what Title does, and none of them can see what the others add.',code:`${TITLE}\n\n${MOVIE}\n\n${SERIES}\n\n${GAME}`,tree:{Title:[.5,0],Movie:[.17,1],Series:[.5,1],Game:[.83,1]},up:[['Movie','Title'],['Series','Title'],['Game','Title']],cls:{film:'Movie',show:'Series',game:'Game'}},
 multiple:{name:'Multiple',say:'One child, two parents. Movie is a Title, and it can also be downloaded.',code:`${TITLE}\n\nclass Downloadable:\n    def download(self):\n        return f"Downloading {self.name}"\n\nclass Movie(Title, Downloadable):\n    def trailer(self):\n        return f"Trailer for {self.name}"`,tree:{Title:[.27,0],Downloadable:[.73,0],Movie:[.5,1]},up:[['Movie','Title'],['Movie','Downloadable']],cls:{film:'Movie'}},
 hybrid:{name:'Hybrid',say:'A mix of the others. Movie and Game share one parent, then one child starts from both of them.',code:`${TITLE}\n\n${MOVIE}\n\n${GAME}\n\nclass InteractiveMovie(Movie, Game):\n    def choose(self):\n        return f"You choose what happens in {self.name}"`,tree:{Title:[.5,0],Movie:[.25,1],Game:[.75,1],InteractiveMovie:[.5,2]},up:[['Movie','Title'],['Game','Title'],['InteractiveMovie','Movie'],['InteractiveMovie','Game']],cls:{pick:'InteractiveMovie'}}};
const MRO={'single Movie':['Movie','Title'],'multilevel LimitedSeries':['LimitedSeries','Series','Title'],'hierarchical Movie':['Movie','Title'],'hierarchical Series':['Series','Title'],'hierarchical Game':['Game','Title'],'multiple Movie':['Movie','Title','Downloadable'],'hybrid InteractiveMovie':['InteractiveMovie','Movie','Game','Title']};
const OWN={Title:['play','add_to_list'],Movie:['trailer'],Series:['next_episode'],LimitedSeries:['play_all'],Game:['high_score'],Downloadable:['download'],InteractiveMovie:['choose']};
const BTN={play:['Play','play'],add_to_list:['My List','plus'],trailer:['Trailer','film'],next_episode:['Next episode','arrow-right'],play_all:['Play all','layers'],high_score:['High score','star'],download:['Download','download'],choose:['Choose the story','route']};
const RET={play:n=>`Playing ${n}`,add_to_list:n=>`${n} is in My List`,trailer:n=>`Trailer for ${n}`,next_episode:n=>`${n}, next episode`,play_all:n=>`All of ${n}, back to back`,high_score:n=>`Best score in ${n}`,download:n=>`Downloading ${n}`,choose:n=>`You choose what happens in ${n}`};
B.INHERIT={T,MRO,OWN,RET};/* the test script checks all of this against Python */
const HOME={film:'single',show:'multilevel',game:'hierarchical',pick:'hybrid'};

const LOW='zIKu9k50SDo';
B.film=(f,title=1)=>{const[k,c]=f[6].split(':'),src=`https://i.ytimg.com/vi/${f[4]}/${f[4]===LOW?'hq':'sd'}${k==='d'?'default':k}.jpg`;return`<span class="fp" style="--z:${f[5]*4/3};--c:${c/100};--a:1.3333"><img src="${src}" alt="" loading="lazy" onerror="this.remove()">${title?`<b>${esc(f[0])}</b>`:''}</span>`};
const shot=(x,title=1)=>x.f?B.film(x.f,title):`<span class="fp" style="--z:1;--c:.5;--a:1.7778"><img src="assets/img/p/${x.pic}.webp" alt="" loading="lazy">${title?`<b>${esc(x.name)}</b>`:''}</span>`;
B.netflix=(id='tv')=>B.tv(`<div class="nx"><header class="nxh"><img src="assets/logos/netflix-n.svg" alt="">${['Home','Films','Series','Games','My List'].map((n,i)=>`<button class="${i?'':'now1'}" data-nx="${n}" data-tv="nx${n}">${n}</button>`).join('')}<i></i></header><div class="scr"><div id="hero"></div><div id="rows"></div></div></div>`,id);

LAB.inheritance={name:'Inheritance',html:()=>`${B.lead('Inheritance','Films, series and games on Netflix all have a Play button. It was written once, in a parent class, and the others inherit it. Press a button on the TV to see who really has the method.',[['What it is','A class that starts from another class, keeps what it has and adds more.'],['How it is written',`${co('class Movie(Title):',{cls:['Title']})} means Movie starts from Title.`],['The words','Title is the parent, base or super class. Movie is the child or sub class.']])}
${B.bench(B.netflix(),'')}
${B.sec('super() runs the parent’s version','A child can have its own __init__. It lets the parent do its part first, then adds the extra bit.',B.play('super',`class Title:
    def __init__(self, name, year):
        self.name = name
        self.year = year

    def about(self):
        return f"{self.name} ({self.year})"

class Movie(Title):
    def __init__(self, name, year, minutes):
        super().__init__(name, year)      # Title fills name and year
        self.minutes = minutes            # Movie adds one more

    def about(self):
        return super().about() + f", {self.minutes} min"

film = Movie("Vikram", 2022, 174)
print(film.about())
print(isinstance(film, Movie), isinstance(film, Title))
print([c.__name__ for c in Movie.__mro__])`))}
${B.sec('Is it an “is a” or a “has a”?','Inheritance only fits when you can say the child is a kind of the parent.',`<div class="kinds k2"><div><h3>Is a: use inheritance</h3><p>A Movie is a Title. A SavingsAccount is an Account. A Cat is an Animal.</p>${B.src(`class Movie(Title):\n    pass`,{cls:['Title'],copy:0})}</div><div><h3>Has a: keep it as an attribute</h3><p>A Series has episodes. A Cart has items. A Car has an engine. None of these is a kind of the other.</p>${B.src(`class Series(Title):\n    def __init__(self, name, year):\n        super().__init__(name, year)\n        self.episodes = []`,{cls:['Title'],copy:0})}</div></div>`)}
${B.uses('Where you will meet it',[['Every class you write',`They all start from ${co('object',{cls:['object']})}, even when you do not say so. That is where printing and comparing come from.`],['Errors',`${co('ValueError',{cls:['ValueError']})} and ${co('KeyError',{cls:['KeyError']})} are children of ${co('Exception',{cls:['Exception']})}. That is why catching Exception catches them all.`],['Machine learning','Your PyTorch model is a child of nn.Module. You write the layers, and training, saving and moving to the GPU are inherited.']])}
${B.quizBox('inheritance',[
 {ask:'What does this print?',code:`class Title:\n    def play(self):\n        return "Playing"\n\nclass Movie(Title):\n    pass\n\nprint(Movie().play())`,opts:['Playing','None','Movie','Error'],why:'Movie has no play of its own, so Python goes up to Title and finds it there.'},
 {ask:'What does this print?',code:`class Title:\n    def play(self):\n        return "Title"\n\nclass Movie(Title):\n    def play(self):\n        return "Movie"\n\nprint(Movie().play())`,opts:['Movie','Title','Title Movie','Error'],why:'Python starts at the object’s own class. Movie has play, so it never needs to go up.'},
 {ask:'Which type is this?',code:`class Account:\n    pass\n\nclass Savings(Account):\n    pass\n\nclass Current(Account):\n    pass`,words:1,opts:['Hierarchical','Multilevel','Multiple','Single'],why:'One parent with more than one child.'},
 {ask:'Which type is this?',code:`class Camera:\n    pass\n\nclass Phone:\n    pass\n\nclass SmartPhone(Phone, Camera):\n    pass`,words:1,opts:['Multiple','Multilevel','Hierarchical','Single'],why:'One child with two parents, both named in its brackets.'},
 {ask:'What does this print?',code:`class A:\n    def who(self):\n        return "A"\n\nclass B:\n    def who(self):\n        return "B"\n\nclass C(A, B):\n    pass\n\nprint(C().who())`,opts:['A','B','AB','Error'],why:'With two parents, Python looks in the first one named. A comes before B in the brackets.'},
 {ask:'What happens here?',code:`class Title:\n    def __init__(self, name):\n        self.name = name\n\nclass Movie(Title):\n    def __init__(self, name, minutes):\n        self.minutes = minutes\n\nprint(Movie("Leo", 164).name)`,opts:["AttributeError: 'Movie' object has no attribute 'name'",'Leo','None','164'],why:'Movie has its own __init__ and never calls super().__init__(name), so nobody stored the name.'}])}`,
run(el){const w=$('#w',el),tv=$('#tv',el),mine=new Set(),D=Object.create(null);let ty='single',it=null,tab='Home',dead=false,rem=null,marks={},tm=0,ready=false;
 const cls=()=>T[ty].cls[it.kind],mro=()=>MRO[`${ty} ${cls()}`],where=m=>mro().find(c=>OWN[c].includes(m)),has=()=>mro().slice().reverse().flatMap(c=>OWN[c]).sort((a,b)=>(a==='play'?-1:b==='play'?1:0));
 const VAR={film:'film',show:'show',game:'game',pick:'story'},line=()=>`${VAR[it.kind]} = ${cls()}("${it.name}", ${it.year})`;
 const key=x=>x.kind+x.name,len=m=>`${Math.floor(m/60)}h ${m%60}m`;
 const hero=()=>{const x=it;$('#hero',tv).innerHTML=`<div class="bill">${shot(x,0)}<div><small>${{film:'Film',show:'Limited series',game:'Game',pick:'You choose the story'}[x.kind]}</small><h3>${esc(x.name)}</h3><p class="mt0"><span>${x.year}</span>${x.f?`<span>${len(x.f[3])}</span><span>${x.f[1]}</span>`:x.eps?`<span>${x.eps} episodes</span>`:''}</p><p>${esc(x.about)}</p><div class="n-b">${has().map(m=>`<button data-m="${m}" data-tv="m${m}" class="${m==='play'?'':'n-2'}" ${m==='add_to_list'?`aria-pressed="${mine.has(key(x))}"`:''}>${ic(m==='add_to_list'&&mine.has(key(x))?'check':BTN[m][1],m==='play'?'fill':'')}${BTN[m][0]}</button>`).join('')}</div></div></div>`};
 const strip=(t,l)=>l.length?`<h4>${t}</h4><div class="frow">${l.map(x=>`<button data-o="${esc(key(x))}" data-tv="o${esc(key(x))}" ${x===it?'aria-current="true"':''}>${shot(x)}</button>`).join('')}</div>`:'';
 const all=()=>Object.values(D).flat();
 const rows=()=>{const m=all().filter(x=>mine.has(key(x)));$('#rows',tv).innerHTML=tab==='My List'?strip('My List',m)||'<p class="n-p">Nothing here yet. Press My List on any title.</p>':(tab==='Home'||tab==='Films'?strip('Films',D.film):'')+(tab==='Home'||tab==='Series'?strip('Limited series',D.show):'')+(tab==='Home'||tab==='Games'?strip('Games',D.game)+strip('You choose the story',D.pick):'');$$('.nxh button',tv).forEach(b=>b.classList.toggle('now1',b.dataset.nx===tab))};
 /* the family tree. A class is a blueprint. The dark arrow points from the child to its parent */
 const tree=()=>{const t=T[ty],lv=Math.max(...Object.values(t.tree).map(p=>p[1]))+1,R=94,H=62,ms=mro(),wd=ty==='hierarchical'?31:ty==='multiple'||ty==='hybrid'?42:56;
  $('#ft',w).innerHTML=`<div class="fam" style="height:${lv*R-(R-H)}px"><svg viewBox="0 0 100 ${lv*R-(R-H)}" preserveAspectRatio="none" aria-hidden="true">${t.up.map(([c,p])=>{const a=t.tree[c],b=t.tree[p],y1=a[1]*R,y2=b[1]*R+H,on=marks[p]&&(marks[c]==='no');return`<path d="M${a[0]*100} ${y1}V${(y1+y2)/2}H${b[0]*100}V${y2}" class="${on?'on':''}"/>`}).join('')}</svg>${Object.entries(t.tree).map(([n,[x,y]])=>`<div class="bp fm ${marks[n]||''} ${ms.includes(n)?'':'out1'}" style="left:${x*100}%;top:${y*R}px;width:${Object.values(t.tree).filter(p=>p[1]===y).length>1?wd:56}%;height:${H}px"><b>${n}</b><span>${OWN[n].map(m=>`<i class="${marks.m===m&&marks[n]==='yes'?'hot':''}">${m}()</i>`).join(' ')}</span></div>`).join('')}</div>`};
 const head=(say,l,o={})=>$('#ev',w).innerHTML=B.now(say,l,{cls:Object.keys(T[ty].tree),obj:[VAR[it.kind]],...o});
 const frame=()=>{w.innerHTML=`<div class="typ" role="group" aria-label="Type of inheritance">${Object.entries(T).map(([k,t])=>`<button data-ty="${k}" aria-pressed="${k===ty}">${t.name}</button>`).join('')}</div><p class="q0">${T[ty].say}</p><div id="ev"></div><div id="ft"></div><div id="tr" class="rev"></div><h3>What this object can do</h3><div class="asks" id="cn"></div>`;
  tr=B.tracer($('#tr',w),T[ty].code+`\n\n${line()}`,{obj:[VAR[it.kind]],idle:'Press any button on the TV. Python starts at the object’s own class and goes up from there.'})};
 let tr=null;
 const can=()=>{$('#cn',w).innerHTML=has().map(m=>{const c=where(m);return`<button data-m="${m}"><code>${B.hl(`${VAR[it.kind]}.${m}()`,{obj:[VAR[it.kind]]})}</code><span class="go0">${c===cls()?'its own':'from '+c}</span></button>`}).join('')};
 const all0=()=>{tr?.stop();marks={};frame();head('On the TV now',line(),{ic:'tv'});tree();can();hero();rows()};
 const nof=(c,m)=>{const L=T[ty].code.split('\n'),a=L.findIndex(l=>l.startsWith(`class ${c}`));if(!m)return a+1;for(let i=a+1;i<L.length;i++)if(L[i].startsWith(`    def ${m}(`))return i+1};
 const call=m=>{const ms=mro(),c=where(m),v=VAR[it.kind],r=RET[m](it.name),path=ms.slice(0,ms.indexOf(c)+1);
  head('You pressed '+BTN[m][0],`${v}.${m}()`,{ic:'tv'});
  tr.play([...path.map((k,i)=>k===c?{n:[nof(k),nof(k,m)],say:`${i?`${k} has it. `:`${k} has ${m}() itself. `}${i?'So the parent’s method runs, on this object.':'No need to go up.'}`,f(){marks={m};path.slice(0,i).forEach(p=>marks[p]='no');marks[k]='yes';tree()}}:{n:nof(k),say:`${i?'Next':'First'}, look in ${k}. There is no ${m}() here.`,f(){marks={m};path.slice(0,i+1).forEach(p=>marks[p]='no');tree()}}),{n:nof(c,m)+1,say:`self is this ${cls()}, so the name is ${B.ret(it.name)}`,f(){marks={m,[c]:'yes'};path.slice(0,-1).forEach(p=>marks[p]='no');tree();head('You pressed '+BTN[m][0],`${v}.${m}()`,{ic:'tv',ret:r})}}],{});
  show(m,r)};
 const show=(m,r)=>{clearTimeout(tm);$('.n-now',tv)?.remove();if(m==='add_to_list'){const k=key(it);mine.has(k)?mine.delete(k):mine.add(k);hero();if(tab==='My List')rows();B.toast(tv,mine.has(k)?r:`${it.name} is out of My List`);$('[data-m=add_to_list]',tv)?.focus({preventScroll:true});return}
  if(m==='download'||m==='high_score'){B.toast(tv,m==='download'?r:`${r}: ${(1200+Math.floor(B.hash(it.name)*8000)).toLocaleString('en-IN')}`);return}
  $('.scn',tv).insertAdjacentHTML('beforeend',`<div class="n-now">${shot(it,0)}<button data-stop data-tv="stop">${ic('arrow-left')}Back</button><p><b>${esc(it.name)}</b>${{play:'Playing',trailer:'Trailer',next_episode:'Episode 2',play_all:`Episode 1 of ${it.eps}`,choose:'What happens next?'}[m]}</p>${m==='choose'?`<div class="n-ch"><button data-stop>Go left</button><button data-stop>Go right</button></div>`:'<i><u></u></i>'}</div>`);$('.n-now [data-stop]',tv).focus({preventScroll:true})};
 const stopNow=()=>{$('.n-now',tv)?.remove();$('.n-b button',tv)?.focus({preventScroll:true})};
 const pick=x=>{it=x;if(!T[ty].cls[x.kind])ty=HOME[x.kind];all0();$('.scr',tv).scrollTo({top:0});$('.n-b button',tv)?.focus({preventScroll:true})};
 tv.addEventListener('click',e=>{const b=e.target.closest('.scn button');if(!b||!ready)return;const d=b.dataset;if('stop'in d)return stopNow();if(d.m)call(d.m);if(d.o)pick(all().find(x=>key(x)===d.o));if(d.nx){tab=d.nx;rows();$('.scr',tv).scrollTop=0;if(tab!=='Home'){const f=$('#rows button',tv);if(f)f.scrollIntoView({block:'nearest'})}}});
 w.addEventListener('click',e=>{const b=e.target.closest('[data-ty],[data-m]');if(!b||!ready)return;if(b.dataset.m){stopNow();const m=b.dataset.m;call(m);if(m==='add_to_list')$(`#cn [data-m="${m}"]`,w)?.focus({preventScroll:true});$('#ev',w).scrollIntoView({block:'nearest',behavior:B.quiet()?'auto':'smooth'});return}
  $('.n-now',tv)?.remove();ty=b.dataset.ty;const ks=Object.keys(T[ty].cls);if(!ks.includes(it.kind))it=D[ks[0]][0];all0();$(`[data-ty="${ty}"]`,w).focus({preventScroll:true})});
 B.load('data/films.js').then(()=>{if(dead)return;const F=FILMS0.map(n=>window.FILMS.find(f=>f[0]===n)).filter(Boolean),more=window.FILMS.filter(f=>f[4]&&!F.includes(f)).slice(0,16);
  D.film=[...F,...more].map(f=>({kind:'film',name:f[0],year:f[2],about:f[8],f}));D.show=SHOWS.map(([name,pic,year,about,eps])=>({kind:'show',name,pic,year,about,eps}));D.game=GAMES.map(([name,pic,year,about])=>({kind:'game',name,pic,year,about}));D.pick=PICK.map(([name,pic,year,about])=>({kind:'pick',name,pic,year,about}));
  it=D.film[0];ready=true;all0();rem=B.remote(tv)},()=>w.innerHTML=B.offline);
 return()=>{dead=true;tr?.stop();clearTimeout(tm);if(typeof rem==='function')rem()}}};
})();
