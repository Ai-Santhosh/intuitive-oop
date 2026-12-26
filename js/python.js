/* Python on the page: coloured code, a box that steps through lines, cards for classes and objects, and an editor that runs real Python.
   One colour rule everywhere: a class is blue, an object is orange, and a value that comes back is black. */
(function(){
const{$,$$,ic,esc,quiet,clamp}=B;
const KW='and as assert break class continue def del elif else except finally for from if import in is lambda not or pass raise return try while with None True False'.split(' ');
const TOK=/(#.*$)|(f?"""[\s\S]*?"""|f?"(?:[^"\\\n]|\\.)*"|f?'(?:[^'\\\n]|\\.)*')|(@\w+)|(\b\d+(?:[._]\d+)*\b)|([A-Za-z_]\w*)/gm;
/* which words are classes and which are objects is read from the code itself. o.cls and o.obj add more */
const names=(t,o={})=>{const cls=new Set([...(o.cls||[]),...[...t.matchAll(/\bclass\s+(\w+)/g)].map(m=>m[1])]),obj=new Set(['self',...(o.obj||[])]);for(const m of t.matchAll(/^\s*(\w+)\s*=\s*([A-Za-z_]\w*)(?:\.\w+)?\(/gm))if(cls.has(m[2]))obj.add(m[1]);return{cls,obj}};
const hl=(t,o={})=>{const{cls,obj}=names((o.all||'')+'\n'+t,o);let out='',at=0,prev='';
 for(const m of t.matchAll(TOK)){out+=esc(t.slice(at,m.index));at=m.index+m[0].length;const[w,c,s,d,n,id]=m,dot=t[m.index-1]==='.';
  const k=c?'tm':s?'ts':d?'td':n?'':KW.includes(id)?'tk':cls.has(id)&&!dot?'tc':obj.has(id)&&!dot?'to':prev==='def'?'tf':'';out+=k?`<span class="${k}">${esc(w)}</span>`:esc(w);prev=w}
 return out+esc(t.slice(at))};
/* the same, cut into lines so a line can be lit. A string never runs over a line in our samples */
const lines=(t,on=[],o={})=>{const all=(o.all||'')+'\n'+t;return t.split('\n').map((l,i)=>`<span class="ln${on.includes(i+1)?' on':''}" data-n="${i+1}">${hl(l,{...o,all})||' '}</span>`).join('')};
const src=(t,o={})=>`<div class="py ${o.c||''}"><pre tabindex="0">${o.on?lines(t,o.on,o):hl(t,o)}</pre>${o.copy===0?'':'<button data-copy>Copy</button>'}</div>`;
/* a line of code inside a sentence, on white */
const co=(t,o)=>`<code class="co">${hl(t,o)}</code>`;
/* a value the way Python prints it */
const repr=v=>v===null||v===undefined?'None':v===true?'True':v===false?'False':typeof v==='number'?String(v):Array.isArray(v)?`[${v.map(repr).join(', ')}]`:v.raw!==undefined?v.raw:(s=>s.includes("'")&&!s.includes('"')?`"${s}"`:`'${s.replace(/\\/g,'\\\\').replace(/'/g,"\\'")}'`)(String(v));
const kind=v=>v===null||v===undefined?'NoneType':typeof v==='boolean'?'bool':typeof v==='number'?Number.isInteger(v)?'int':'float':Array.isArray(v)?'list':v.type||'str';
const ret=(v,o={})=>`<b class="ret ${o.err?'bad':''}">${esc(o.raw?v:repr(v))}</b>`;
/* a class is drawn as a blueprint: names only, no values */
const plan=(name,at=[],fn=[],o={})=>`<div class="bp ${o.c||''}" ${o.at||''}><header><small>class</small><b>${name}</b>${o.from?`<em>starts from ${o.from}</em>`:''}</header>${at.length?`<ul>${at.map(a=>`<li>${a}</li>`).join('')}</ul>`:''}${fn.length?`<ul class="fn">${fn.map(a=>{const[n,c]=Array.isArray(a)?a:[a,''];return`<li class="${c}">${n}()</li>`}).join('')}</ul>`:''}</div>`;
/* an object is drawn as a card: every name with its own value. rows: [name, value, class] */
const card=(name,cls,rows,o={})=>`<div class="ob ${o.c||''}"><header><b>${esc(name)}</b><small>${o.sub||`made from ${cls}`}</small></header>${o.top||''}<table>${rows.map(([k,v,c=''])=>`<tr class="${c}"><th>${esc(k)}</th><td>${v&&v.html!==undefined?v.html:esc(repr(v))}</td></tr>`).join('')}</table>${o.end||''}</div>`;
/* what you just did, and the line of Python it ran */
const now=(say,line,o={})=>`<div class="did">${ic(o.ic||'smartphone')}<div><p>${say}</p><code>${hl(line,o)}</code></div>${o.ret!==undefined?ret(o.ret,o):''}</div>`;

/* code that is stepped through. play([{n:[lines],say,f}]) lights the lines in turn and calls f for each */
const tracer=(host,code,o={})=>{let st=[],k=-1,t=0;const wait=o.ms||1150;
 host.innerHTML=`<div class="py trc"><pre tabindex="0"></pre></div><div class="trs"><p role="status"></p><div><button data-st="-1" aria-label="Previous step">${ic('chevron-left')}</button><span></span><button data-st="1" aria-label="Next step">${ic('chevron-right')}</button><button data-st="0">${ic('rotate-ccw')}Replay</button></div></div>`;
 const pre=$('pre',host),say=$('.trs>p',host),draw=()=>{const s=st[k],n=s?[].concat(s.n||[]):[];pre.innerHTML=lines(code,n,o);say.innerHTML=s?s.say:o.idle||'';$('.trs>div span',host).textContent=st.length?`${k+1} of ${st.length}`:'';$('.trs>div',host).hidden=!st.length;const[a,b]=$$('.trs>div button',host);a.disabled=k<=0;b.disabled=k>=st.length-1;
  const l=$('.ln.on',pre);if(l&&pre.scrollHeight>pre.clientHeight+4){const y=l.offsetTop-pre.offsetTop;if(y<pre.scrollTop+20||y>pre.scrollTop+pre.clientHeight-50)pre.scrollTop=y-pre.clientHeight*.35}};
 const to=n=>{k=clamp(n,0,st.length-1);draw();st[k]?.f?.()};
 const auto=()=>{clearTimeout(t);if(k<st.length-1)t=setTimeout(()=>{to(k+1);auto()},wait)};
 host.onclick=e=>{const b=e.target.closest('[data-st]');if(!b)return;const d=+b.dataset.st;clearTimeout(t);if(d)to(k+d);else{to(0);auto()}};
 draw();
 return{play(s,p={}){clearTimeout(t);st=s;if(p.at!==undefined){to(p.at);return}to(0);auto()},set(c,p){code=c;Object.assign(o,p||{});clearTimeout(t);st=[];k=-1;draw()},stop(){clearTimeout(t)},get at(){return k}}};

/* ---------- real Python, in a worker so a loop that never ends cannot freeze the page ---------- */
const PYODIDE='https://cdn.jsdelivr.net/pyodide/v0.29.0/full/';
const HELP=String.raw`
import sys, io, json, types, builtins
def _go(src):
    out = io.StringIO(); steps = []; ns = {'__name__': '__main__'}; keep = {}
    def mine(v):
        return type(v).__module__ == '__main__' and not isinstance(v, type) and type(v) in made
    made = set()
    def show(v, nm, d=0):
        if isinstance(v, type): return v.__name__
        if mine(v): return nm.get(id(v)) or 'a ' + type(v).__name__
        if isinstance(v, (types.FunctionType, types.MethodType, types.BuiltinFunctionType)): return v.__name__ + '()'
        if isinstance(v, types.ModuleType): return 'module ' + v.__name__
        if d < 2 and type(v) in (list, tuple, set) and len(v) < 40:
            s = ', '.join(show(x, nm, d + 1) for x in v)
            return {'list': '[%s]', 'tuple': '(%s)', 'set': '{%s}'}[type(v).__name__] % s
        if d < 2 and type(v) is dict and len(v) < 40:
            return '{' + ', '.join(show(a, nm, d + 1) + ': ' + show(b, nm, d + 1) for a, b in v.items()) + '}'
        try: s = object.__repr__(v) if type(v).__module__ == '__main__' else repr(v)
        except Exception: s = type(v).__name__
        return s if len(s) < 90 else s[:87] + '...'
    def snap(fr, line, what, val=None):
        for v in ns.values():
            if isinstance(v, type) and v.__module__ == '__main__': made.add(v)
        loc = {} if fr is None or fr.f_locals is ns or fr.f_code.co_name == '<module>' else dict(fr.f_locals)
        nm, todo = {}, []
        for k, v in list(ns.items()):
            if k.startswith('__'): continue
            if mine(v): nm.setdefault(id(v), k); todo.append(v)
            elif type(v) in (list, tuple):
                for i, x in enumerate(v[:20]):
                    if mine(x): nm.setdefault(id(x), '%s[%d]' % (k, i)); todo.append(x)
            elif type(v) is dict:
                for a, x in list(v.items())[:20]:
                    if mine(x): nm.setdefault(id(x), '%s[%r]' % (k, a)); todo.append(x)
        for k, v in loc.items():
            if mine(v): nm.setdefault(id(v), k); todo.append(v)
        seen, objs = set(), []
        while todo and len(objs) < 24:
            v = todo.pop(0)
            if id(v) in seen: continue
            seen.add(id(v)); at = dict(getattr(v, '__dict__', {}))
            for x in at.values():
                for y in (x if type(x) in (list, tuple) else [x]):
                    if mine(y): todo.append(y)
            objs.append((v, at))
        O = [dict(id=id(v), name=nm.get(id(v), ''), cls=type(v).__name__, at={k: show(x, nm) for k, x in at.items()}) for v, at in objs]
        C = []
        for k, v in ns.items():
            if isinstance(v, type) and v.__module__ == '__main__' and v.__name__ == k:
                A, F = {}, []
                for a, x in vars(v).items():
                    if a in ('__module__', '__qualname__', '__doc__', '__dict__', '__weakref__', '__abstractmethods__', '_abc_impl', '__firstlineno__', '__static_attributes__', '__classcell__', '__annotations__', '__hash__', '__annotate_func__', '__annotations_cache__', '__conditional_annotations__'): continue
                    if callable(x) or isinstance(x, (classmethod, staticmethod, property)): F.append(a)
                    else: A[a] = show(x, nm)
                C.append(dict(name=k, bases=[b.__name__ for b in v.__bases__ if b is not object], at=A, fn=F, abstract=bool(getattr(v, '__abstractmethods__', None))))
        G = {k: show(v, nm) for k, v in ns.items() if not k.startswith('__') and not isinstance(v, (type, types.FunctionType, types.ModuleType, types.BuiltinFunctionType)) and not mine(v)}
        L = {k: show(v, nm) for k, v in loc.items() if not k.startswith('__')}
        steps.append(dict(line=line, what=what, fn='' if fr is None or fr.f_code.co_name == '<module>' else getattr(fr.f_code, 'co_qualname', fr.f_code.co_name), out=out.tell(), objs=O, cls=C, vars=G, loc=L, val=None if val is None else show(val, nm)))
    def tr(fr, ev, arg):
        if fr.f_code.co_filename != '<you>': return None
        if fr.f_code.co_name in ('<listcomp>', '<genexpr>', '<dictcomp>', '<lambda>'): return None
        if len(steps) < 260 and ev in ('line', 'return'):
            body = fr.f_code.co_name == '<module>'
            if ev == 'line': snap(fr, fr.f_lineno, 'line')
            elif not body and fr.f_code.co_name not in made_names() and arg is not None: snap(fr, fr.f_lineno, 'return', arg)
        return tr
    def made_names(): return {k for k, v in ns.items() if isinstance(v, type)}
    def no_input(*a): raise RuntimeError('input() is switched off here. Write the value in the code instead.')
    err = None; old = sys.stdout; bi = dict(vars(builtins)); bi['input'] = no_input; ns['__builtins__'] = bi
    try:
        code = compile(src, '<you>', 'exec'); sys.stdout = out; sys.settrace(tr)
        exec(code, ns)
    except SyntaxError as e:
        err = dict(type=type(e).__name__, msg=e.msg, line=e.lineno)
    except BaseException as e:
        sys.settrace(None); ln = None; tb = e.__traceback__
        while tb:
            if tb.tb_frame.f_code.co_filename == '<you>': ln = tb.tb_lineno
            tb = tb.tb_next
        err = dict(type=type(e).__name__, msg=str(e), line=ln)
    finally:
        sys.settrace(None); sys.stdout = old
    try: snap(None, err['line'] if err else 0, 'end')
    except Exception: pass
    t = out.getvalue()
    return json.dumps(dict(out=t[:20000], cut=len(t) > 20000, err=err, steps=steps))
`;
let wk=null,ready=null,id=0;const wait=new Map();
const boot=()=>ready||(ready=new Promise((ok,no)=>{const code=`const say=(m)=>postMessage(m);let go;try{importScripts('${PYODIDE}pyodide.js')}catch(e){say({off:1})}
 if(self.loadPyodide)loadPyodide({indexURL:'${PYODIDE}'}).then(py=>{py.runPython(${JSON.stringify(HELP)});go=py.globals.get('_go');say({up:1,v:py.runPython('import sys;sys.version.split()[0]')})},e=>say({off:1}));
 onmessage=e=>{let r;try{r=go(e.data.code)}catch(x){r=JSON.stringify({out:'',steps:[],err:{type:'Error',msg:String(x).slice(0,300)}})}say({id:e.data.id,r})}`;
 wk=new Worker(URL.createObjectURL(new Blob([code],{type:'text/javascript'})));const t=setTimeout(()=>fail(),60000),fail=()=>{clearTimeout(t);wk?.terminate();wk=null;ready=null;no(Error('off'))};
 wk.onerror=fail;wk.onmessage=e=>{const d=e.data;if(d.off)fail();else if(d.up){clearTimeout(t);B.pyVersion=d.v;ok()}else{wait.get(d.id)?.(d.r);wait.delete(d.id)}}}));
/* runs code and gives back what it printed, any error, and a picture of memory at every line */
B.python=async code=>{try{await boot()}catch(e){return{off:1}}const n=++id;
 return new Promise(ok=>{const t=setTimeout(()=>{wait.delete(n);wk?.terminate();wk=null;ready=null;ok({slow:1})},8000);wait.set(n,r=>{clearTimeout(t);ok(JSON.parse(r))});wk.postMessage({id:n,code})})};

/* ---------- the editor: code on the left, what Python did on the right ---------- */
const PLAY=Object.create(null);
const play=(key,code,o={})=>{PLAY[key]={code,...o};return`<div class="pg0 ${o.c||''}" data-play="${key}"></div>`};
const run=(h,p,key,code)=>B.sec(h,p,play(key,code));
/* memory drawn from what Python reports, for any code */
const memory=(s,old)=>{const was=(o,k)=>{const x=old?.objs.find(q=>q.id===o.id);return!x||x.at[k]!==o.at[k]};
 const V=Object.entries(s.vars),L=s.fn?Object.entries(s.loc):[];
 return`${s.cls.length?`<div class="mem">${s.cls.map(c=>plan(c.name,Object.entries(c.at).map(([k,v])=>`${esc(k)} = ${esc(v)}`),c.fn.map(f=>[esc(f),s.fn===c.name+'.'+f?'hot':'']),{from:c.bases.join(' and '),c:c.abstract?'abs':''})).join('')}</div>`:''}${s.objs.length?`<div class="mem">${s.objs.map(o=>card(o.name||'new object',o.cls,Object.entries(o.at).map(([k,v])=>[k,{html:esc(v)},was(o,k)?'hot':'']),{end:Object.keys(o.at).length?'':'<p class="nil">No attributes yet</p>'})).join('')}</div>`:''}${V.length||L.length?`<table class="vars">${V.map(([k,v])=>`<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}${L.map(([k,v])=>`<tr class="loc"><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</table>`:''}`};
const mount=box=>{const o=PLAY[box.dataset.play];let code=o.code,R=null,k=0,busy=0,dead=false;
 box.innerHTML=`<div class="ped"><div class="peh"><b>${o.file||'lesson.py'}</b><button data-p="reset">Undo my changes</button></div><div class="pec"><pre aria-hidden="true"></pre><textarea spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Python code. Press Escape then Tab to leave the editor"></textarea></div><div class="pef"><button class="b1" data-p="run">${ic('play','fill')}Run</button><span role="status">Change anything, then run it. This is real Python.</span></div></div><div class="pes"><p class="pe0">Press Run. The output appears here, with a picture of every class and object at each line.</p></div>`;
 const ta=$('textarea',box),pre=$('.pec pre',box),out=$('.pes',box),say=$('.pef span',box);let on=0;
 const paint=()=>{pre.innerHTML=lines(ta.value,on?[on]:[]);ta.style.height='auto';ta.style.height=pre.offsetHeight+'px'},fill=t=>{ta.value=t;on=0;paint()};
 ta.oninput=()=>{on=0;paint()};let esc0=0;
 ta.onkeydown=e=>{if(e.key==='Escape'){esc0=1;return}if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();go();return}
  if(e.key==='Tab'&&!esc0&&!e.shiftKey){e.preventDefault();ta.setRangeText('    ',ta.selectionStart,ta.selectionEnd,'end');ta.oninput()}
  if(e.key==='Enter'&&!e.shiftKey){const l=ta.value.slice(0,ta.selectionStart).split('\n').pop(),ind=l.match(/^ */)[0]+(/:\s*(#.*)?$/.test(l)?'    ':'');if(ind){e.preventDefault();ta.setRangeText('\n'+ind,ta.selectionStart,ta.selectionEnd,'end');ta.oninput()}}esc0=0};
 const step=n=>{k=clamp(n,0,R.steps.length-1);const s=R.steps[k],f=$('.pe2',out);if(!s)return;on=s.line||0;paint();
  const what=s.what==='end'?R.err?'It stopped here with an error.':'Finished. This is everything in memory.':s.what==='return'?`${esc(s.fn)} returns ${ret(s.val,{raw:1})}`:`About to run line ${s.line}${s.fn?` inside ${co(s.fn+'()',{cls:s.cls.map(c=>c.name)})}`:''}`;
  $('.pe1 span',out).innerHTML=what;$('.pe1 input',out).value=k;const[a,b]=$$('.pe1 button',out);a.disabled=!k;b.disabled=k>=R.steps.length-1;f.innerHTML=memory(s,R.steps[k-1])};
 const go=async()=>{if(busy)return;busy=1;box.classList.add('busy');say.textContent=ready?'Running.':'Starting Python. The first time takes a few seconds.';
  const r=await B.python(ta.value);busy=0;if(dead)return;box.classList.remove('busy');
  if(r.off){say.textContent='';out.innerHTML='<p class="pe0">Python could not start. It comes from the internet the first time you press Run, so check your connection and try again. Everything else on this page works without it.</p>';return}
  if(r.slow){say.textContent='';out.innerHTML='<p class="pe0">Stopped after 8 seconds. A loop in this code never ends, so check its condition.</p>';return}
  R=r;say.textContent=`Python ${B.pyVersion}`;
  out.innerHTML=`<h4>Output</h4><pre class="pout" tabindex="0">${esc(r.out)||'<i>Nothing was printed.</i>'}${r.cut?'\n<i>The rest is cut off.</i>':''}</pre>${r.err?`<p class="pe9"><b>${esc(r.err.type)}</b>${r.err.line?` on line ${r.err.line}`:''}<br>${esc(r.err.msg)}</p>`:''}${r.steps.length?`<h4>In memory</h4><div class="pe1"><button aria-label="Previous line" data-k="-1">${ic('chevron-left')}</button><input type="range" min="0" max="${r.steps.length-1}" aria-label="Line of the run"><button aria-label="Next line" data-k="1">${ic('chevron-right')}</button><span role="status"></span></div><div class="pe2"></div>`:''}`;
  if(r.steps.length)step(r.steps.length-1);else{on=r.err?.line||0;paint()}};
 out.addEventListener('input',e=>{if(e.target.type==='range')step(+e.target.value)});
 box.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.p==='run')go();if(b.dataset.p==='reset')fill(code);if(b.dataset.k){step(k+ +b.dataset.k)}});
 fill(code);box.fill=(t,name)=>{code=t;fill(t);if(name)$('.peh b',box).textContent=name;R=null;out.innerHTML='<p class="pe0">Press Run to see what it prints and what it makes.</p>'};box.go=go;
 document.fonts?.ready.then(()=>dead||paint());return()=>dead=true};
B.plays=el=>{const l=$$('[data-play]',el).map(mount);$$('.quiz[data-q]',el).forEach(B.quiz);return()=>l.forEach(f=>f())};
Object.assign(B,{hl,lines,src,co,repr,kind,ret,plan,card,now,tracer,play,run,PLAY,SAMPLES:PLAY});
})();
