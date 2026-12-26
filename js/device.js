/* The devices every lesson runs on: a phone, a laptop with a browser, and a television with a remote. */
(function(){
const{$,$$,ic}=B;
/* a few more Lucide icons (ISC licence) that only the app screens use */
Object.assign(window.ICONS,{trash:'<path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>','lock-open':'<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 9.900-1"/>'});
const BARS='<svg viewBox="0 0 18 12"><rect y="8" width="3" height="4" rx="1"/><rect x="5" y="5.500" width="3" height="6.500" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" width="3" height="12" rx="1"/></svg>',WIFI='<svg viewBox="0 0 17 12"><path d="M8.500 2.300c2.400 0 4.600.9 6.200 2.500l1.200-1.200A10.400 10.400 0 0 0 8.500.5C5.700.5 3 1.600 1.100 3.600l1.200 1.200A8.700 8.700 0 0 1 8.500 2.300zm0 3.900c1.300 0 2.600.5 3.500 1.400l1.200-1.200a6.800 6.800 0 0 0-9.400 0L5 7.600c.9-.9 2.200-1.400 3.500-1.400zm0 3.300c-.7 0-1.300.3-1.800.7l1.800 1.800 1.800-1.800c-.5-.4-1.100-.7-1.800-.7z"/></svg>',CELL='<svg viewBox="0 0 27 12"><rect x=".5" y=".5" width="22" height="11" rx="3.500" fill="none" stroke="currentColor" opacity=".45"/><rect x="2" y="2" width="17" height="8" rx="2"/><path d="M24 4v4c.9-.3 1.500-1.100 1.500-2S24.900 4.300 24 4z" opacity=".5"/></svg>';
const now=()=>{const d=new Date();return`${d.getHours()%12||12}:${String(d.getMinutes()).padStart(2,'0')}`};
const bar=`<div class="sbar" aria-hidden="true"><span class="clk"></span><span>${BARS}${WIFI}${CELL}</span></div>`;
const tick=()=>$$('.clk').forEach(c=>c.textContent=now());setInterval(tick,15000);
/* html is the app. c adds a class: "dk" for a dark screen */
B.phone=(html,c='',id='')=>`<div class="dev phone ${c}"${id?` id="${id}"`:''}><div class="scn">${bar}<i class="isle"></i>${html}<i class="hbar"></i></div></div>`;
B.laptop=(html,{app,title,url})=>`<div class="dev laptop"><div class="lid"><div class="scn"><div class="chrome" aria-hidden="true"><div class="tabr"><i class="dots"></i><span class="btab">${B.app(app,17)}<em>${title}</em></span></div><div class="omni">${ic('arrow-left')}${ic('refresh-cw')}<span>${ic('lock')}${url}</span></div></div>${html}</div></div><div class="deck0"></div></div>`;
B.tv=(html,id='')=>`<div class="dev tv"${id?` id="${id}"`:''}><div class="set"><div class="scn">${html}</div></div><div class="rem" role="group" aria-label="TV remote"><i class="pw" aria-hidden="true">${ic('power')}</i><div class="pad">${[['ArrowUp','chevron-up','Up','u'],['ArrowLeft','chevron-left','Left','l'],['Enter','','OK','ok'],['ArrowRight','chevron-right','Right','r'],['ArrowDown','chevron-down','Down','d']].map(([k,i,n,c])=>`<button class="${c}" data-key="${k}" ${i?`aria-label="${n}"`:''}>${i?ic(i):n}</button>`).join('')}</div><button class="hm" data-key="Home" aria-label="Back to the top">${ic('house')}</button><img src="assets/logos/netflix-full.svg" alt=""></div></div>`;
/* the app icons */
const APP={amazon:['#fff','amazon-app.svg'],netflix:['#000','netflix-n.svg'],instagram:['#fff','instagram.svg',1],uber:['#000','uber-full.svg'],bank:['#fff','axis-glyph.svg']};
B.app=(id,s=34)=>{const[bg,f,full]=APP[id];return`<span class="appi a-${id}" style="--s:${s}px;background:${bg}"><img src="assets/logos/${f}" alt="" ${full?'style="width:100%;height:100%"':''}></span>`};
/* a short message inside a device, the way apps show them */
B.toast=(dev,t)=>{const s=$('.scn',dev);$('.toast',s)?.remove();const d=document.createElement('div');d.className='toast';d.setAttribute('role','status');d.textContent=t;s.append(d);setTimeout(()=>d.remove(),2600)};
/* the remote moves to the nearest button in that direction, and so do the arrow keys */
B.remote=tv=>{let at=null;const s=$('.scn',tv),all=()=>$$('button',s).filter(b=>b.offsetWidth&&!b.disabled);
 const go=k=>{const l=all();if(!l.length)return;let c=s.contains(document.activeElement)&&document.activeElement.tagName==='BUTTON'?document.activeElement:at&&l.find(b=>b===at||(b.dataset.tv&&b.dataset.tv===at.dataset.tv));if(k==='Enter'){(c||l[0]).click();return}if(k==='Home'){$$('.scr',s).forEach(q=>q.scrollTop=0);at=l[0];at.focus({preventScroll:true});return}if(!c){at=$('[aria-pressed=true]',s)||l[0]}else{const r=c.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,h=k==='ArrowLeft'||k==='ArrowRight',sg=k==='ArrowRight'||k==='ArrowDown'?1:-1;
   const best=l.filter(b=>b!==c).map(b=>{const q=b.getBoundingClientRect(),dx=q.left+q.width/2-cx,dy=q.top+q.height/2-cy,main=(h?dx:dy)*sg,side=Math.abs(h?dy:dx);return{b,ok:main>4&&(!h||side<q.height*.6),d:main+side*(h?3:.35)}}).filter(x=>x.ok).sort((a,b)=>a.d-b.d)[0];at=best?.b||c}
  at.focus({preventScroll:true});const box=at.closest('.scr2'),r=at.getBoundingClientRect();if(box){const q=box.getBoundingClientRect();if(r.left<q.left+20)box.scrollLeft-=q.left+20-r.left;else if(r.right>q.right-20)box.scrollLeft+=r.right-q.right+20}const v=at.closest('.scr');if(v){const q=v.getBoundingClientRect();if(r.top<q.top+34)v.scrollTop-=q.top+34-r.top;else if(r.bottom>q.bottom-14)v.scrollTop+=r.bottom-q.bottom+14}};
 $('.rem',tv).onclick=e=>{const b=e.target.closest('[data-key]');if(!b)return;const was=at;if(was&&!s.contains(document.activeElement)&&document.contains(was))was.focus({preventScroll:true});go(b.dataset.key)};
 s.addEventListener('focusin',e=>{if(e.target.tagName==='BUTTON')at=e.target});
 s.addEventListener('keydown',e=>{if(e.target.tagName!=='BUTTON'||!/^Arrow/.test(e.key))return;e.preventDefault();go(e.key)})};
/* Each device keeps its true shape. It is drawn at one size and then scaled as a whole to fit the room, so it is never stretched or squashed */
const SIZE={phone:[400,836],laptop:[1010,657]};
B.fit=()=>$$('.flt').forEach(f=>{const x=$('.phone,.laptop',f);if(!x)return;f.style.cssText=x.style.cssText='';if(innerWidth<=620)return;
 const[w,h]=SIZE[['phone','laptop'].find(k=>x.classList.contains(k))],r=f.parentNode,s=Math.max(.5,Math.min((r.clientWidth-52)/w,innerWidth>980?(innerHeight-64-(w<h?26:72))/h:1,1.15));
 f.style.cssText=`width:${w*s}px;height:${h*s}px`;x.style.cssText=`width:${w}px;height:${h}px;transform:scale(${s});transform-origin:0 0`});
addEventListener('resize',B.fit);
B.tick=tick;
})();
