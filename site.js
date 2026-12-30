(()=>{
const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)],R=document.documentElement;
const calmo=matchMedia('(prefers-reduced-motion: reduce)').matches,mouse=matchMedia('(hover: hover)').matches;
const lim=x=>Math.max(0,Math.min(1,x));
// troca de página: cortina preta com o nome da página
const cort=$('.cortina');
if(R.classList.contains('chegando')){cort.textContent=sessionStorage.nome||'';sessionStorage.removeItem('nome');
  setTimeout(()=>{cort.classList.add('some');R.classList.remove('chegando');setTimeout(()=>{cort.style.transition='none';cort.classList.remove('some');cort.offsetWidth;cort.style.transition=''},900)},650)}
document.addEventListener('click',e=>{const a=e.target.closest('a[data-nome]');
  if(!a||calmo||e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();
  if(a.pathname===location.pathname){fecha();scrollTo({top:0,behavior:'smooth'});return}
  cort.textContent=sessionStorage.nome=a.dataset.nome;cort.classList.add('sobe');setTimeout(()=>location.href=a.href,640)});
addEventListener('pageshow',e=>{if(e.persisted){cort.classList.remove('sobe');sessionStorage.removeItem('nome')}});
// menu
const menu=$('.menu'),abre=$('[data-menu]');
function fecha(){if(!menu.classList.contains('aberto'))return;menu.classList.remove('aberto');menu.inert=true;abre.focus({preventScroll:true})}
abre.onclick=()=>{menu.classList.add('aberto');menu.inert=false;$('.fechar',menu).focus({focusVisible:false})};
$('.fechar',menu).onclick=fecha;
// entradas
const io=new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vis');io.unobserve(e.target)}}),{rootMargin:'0px 0px -7% 0px'});
$$('.rev').forEach(e=>io.observe(e));
// trabalhos
const pl=$('.player'),pv=pl&&$('video',pl);let foco;
function sai(){if(pl&&pl.classList.contains('aberto')){pl.classList.remove('aberto');pl.inert=true;pv.pause();pv.removeAttribute('src');pv.load();foco&&foco.focus({preventScroll:true})}}
const toca=c=>{const v=$('video',c);if(!v.src)v.src=v.dataset.src;v.play().then(()=>c.classList.add('toca')).catch(()=>{})},para=c=>{$('video',c).pause();c.classList.remove('toca')};
const vis=!mouse&&!calmo&&new IntersectionObserver(l=>l.forEach(e=>e.isIntersecting?toca(e.target):para(e.target)),{rootMargin:'-32% 0px -32% 0px'});
$$('.card').forEach(c=>{if(mouse&&!calmo){c.onmouseenter=()=>toca(c);c.onmouseleave=()=>para(c)}else if(vis)vis.observe(c);
  if(c.dataset.v)c.onclick=()=>{foco=c;pv.src=c.dataset.v;$('p',pl).textContent=c.dataset.t;pl.inert=false;pl.classList.add('aberto');pv.play().catch(()=>{});$('.fechar',pl).focus({focusVisible:false})}});
if(pl)pl.onclick=e=>{if(e.target!==pv)sai()};
addEventListener('keydown',e=>{if(e.key==='Escape'){sai();fecha()}});
// rolagem
const vm=$('.manifesto video'),topo=$('.topo'),dock=$('.dock'),capa=$('.capa'),man=$('.manifesto'),foto=$('.capa-foto'),noite=$('.noite'),nome=$('.capa-nome'),info=$('.capa-info'),ps=$$('.manifesto .p'),esc=$$('.escuro[data-topo]');
let y0=scrollY,ped=0;
function quadro(){ped=0;const y=scrollY,H=innerHeight;
  if(capa&&!calmo){const t=lim(y/(capa.offsetHeight-H));foto.style.transform=`scale(${1-t*.18})`;foto.style.opacity=lim(1-t*1.6);nome.style.translate='0 0';nome.style.scale=1;info.style.translate='0 0';nome.style.opacity=lim(1-t*1.5);info.style.opacity=t?lim(1-t*1.5):'';noite.style.opacity=lim((t-.35)/.6);}
  if(man&&!calmo){const r=man.getBoundingClientRect();vm.style.opacity=.26*Math.min(lim((H*.45-r.top)/(H*.45)),lim((r.bottom-H*.55)/(H*.45)));const t=lim((-r.top+H*.25)/(r.height-H*1.05));ps.forEach((p,i)=>p.classList.toggle('on',i<t*ps.length*1.2))}
  topo.classList.toggle('solta',!!man&&man.getBoundingClientRect().bottom>H*.9);topo.classList.toggle('claro',(capa&&!calmo&&+noite.style.opacity>.55&&capa.getBoundingClientRect().bottom>34)||esc.some(s=>{const r=s.getBoundingClientRect();return r.top<=34&&r.bottom>34}));
  if(Math.abs(y-y0)>6){dock.classList.toggle('fora',y>y0&&y>H*.4);y0=y}}
addEventListener('scroll',()=>{ped||(ped=requestAnimationFrame(quadro))},{passive:true});addEventListener('resize',quadro);
const vf=$('.manifesto video');if(vf&&!calmo)new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){vf.src||(vf.src=vf.dataset.src);vf.play().catch(()=>{})}else vf.pause()}),{rootMargin:'60% 0px'}).observe(vf);
if(!calmo){const iv=new IntersectionObserver(l=>l.forEach(e=>{const v=e.target;if(e.isIntersecting){v.src||(v.src=v.dataset.vivo);v.play().catch(()=>{})}else v.pause()}),{rootMargin:'20% 0px'});$$('[data-vivo]').forEach(v=>iv.observe(v))}
if(capa)Promise.race([Promise.all([document.fonts.ready,foto.decode().catch(()=>{})]),new Promise(r=>setTimeout(r,2500))]).then(()=>capa.classList.add('pronta'));
// linha do tempo: a rolagem passa o filme
const lin=$('.linha');
if(lin){
const tr=$('.linha-trilho',lin),luz=$('.linha-luz',lin),big=$('.linha-grande',lin),qs=$$('.t-q',lin);
let fx=0,pts=[];
const mede=()=>{if(calmo){lin.classList.remove('anima');return}
lin.classList.add('anima');tr.style.setProperty('--x','0px');
fx=Math.max(0,tr.scrollWidth-innerWidth);pts=qs.map(q=>q.offsetLeft+tr.offsetLeft*0);
lin.style.setProperty('--alt',(innerHeight+fx*1.15)+'px');passa()};
const passa=()=>{if(!lin.classList.contains('anima'))return;
const r=lin.getBoundingClientRect(),p=Math.min(1,Math.max(0,-r.top/Math.max(1,r.height-innerHeight))),x=-p*fx;
tr.style.setProperty('--x',x+'px');
const pad=parseFloat(getComputedStyle(tr).paddingLeft),W=innerWidth,cab=W*(W<821?.72:.62);
const vis=r.top<innerHeight*.6;
luz.style.setProperty('--luz-x',Math.min(1,Math.max(0,(cab-x)/tr.scrollWidth)).toFixed(4));
let a=qs[0];
qs.forEach((q,k)=>{const px=pad+q.offsetLeft+x;const on=vis&&px<cab;q.classList.toggle('on',on);if(on&&px<=W*.5)a=q});
if(!vis)a=null;
qs.forEach(q=>q.classList.toggle('agora',q===a));
const y=(a||qs[0]).dataset.ano;if(big.textContent!==y)big.textContent=y};
addEventListener('scroll',passa,{passive:true});addEventListener('resize',mede);mede()}
$$('.car').forEach(c=>{const tr=$('.car-trilho',c),qs=$$('.car-q',c),ct=$('.car-cont',c),bar=$('.car-barra',c),n=qs.length;let at=0,t=0,pausa=false,visto=false,pt=0;
const pad=v=>String(v).padStart(2,'0');
const vai=k=>{k=(k+n)%n;const fim=tr.scrollWidth-tr.clientWidth;tr.scrollTo({left:Math.min(fim,qs[k].offsetLeft-tr.offsetLeft),behavior:calmo?'auto':'smooth'});at=k;marca()};
const marca=()=>{qs.forEach((q,i)=>q.classList.toggle('ativa',i===at));ct.textContent=pad(at+1)+' / '+pad(n);bar.style.setProperty('--pg',((at+1)/n).toFixed(3))};
const le=()=>{const x=tr.scrollLeft,fim=tr.scrollWidth-tr.clientWidth;let k=0,d=1e9;qs.forEach((q,i)=>{const e=Math.abs(q.offsetLeft-tr.offsetLeft-x);if(e<d){d=e;k=i}});if(x>=fim-4)k=Math.max(k,n-1-Math.round((fim-qs[k].offsetLeft+tr.offsetLeft)/qs[0].offsetWidth));if(k!==at){at=k;marca()}};
let raf=0;tr.addEventListener('scroll',()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(le)},{passive:true});
$('.car-ant',c).addEventListener('click',()=>{vai(at-1);segura()});$('.car-prox',c).addEventListener('click',()=>{vai(at+1);segura()});
const segura=()=>{pt=Date.now()+9000};
const roda=()=>{clearInterval(t);if(calmo)return;t=setInterval(()=>{if(visto&&!pausa&&!document.hidden&&Date.now()>pt)vai(at+1)},3600)};
c.addEventListener('mouseenter',()=>pausa=true);c.addEventListener('mouseleave',()=>pausa=false);
c.addEventListener('focusin',()=>pausa=true);c.addEventListener('focusout',()=>pausa=false);
tr.addEventListener('pointerdown',segura,{passive:true});tr.addEventListener('wheel',segura,{passive:true});
new IntersectionObserver(e=>{visto=e[0].isIntersecting},{threshold:.35}).observe(c);
io.observe(c);marca();roda()});
$$('.tira').forEach(c=>{const tr=$('.tira-trilho',c);let dir=1,ate=0,visto=false,em=false,last=0,acc=0;
const passo=()=>{const q=$('.tq',tr);return q?q.offsetWidth+14:300};
const segura=ms=>{ate=performance.now()+(ms||5000)};
$('.car-ant',c).addEventListener('click',()=>{segura(6000);tr.scrollBy({left:-passo(),behavior:calmo?'auto':'smooth'})});
$('.car-prox',c).addEventListener('click',()=>{segura(6000);tr.scrollBy({left:passo(),behavior:calmo?'auto':'smooth'})});
c.addEventListener('mouseenter',()=>em=true);c.addEventListener('mouseleave',()=>em=false);
c.addEventListener('focusin',()=>em=true);c.addEventListener('focusout',()=>em=false);
tr.addEventListener('pointerdown',()=>segura(5000),{passive:true});tr.addEventListener('wheel',()=>segura(4000),{passive:true});tr.addEventListener('touchstart',()=>segura(5000),{passive:true});
new IntersectionObserver(e=>{visto=e[0].isIntersecting},{threshold:.2}).observe(c);io.observe(c);
if(calmo)return;
const anda=t=>{const dt=Math.min(64,t-(last||t));last=t;
if(visto&&!em&&!document.hidden&&t>ate){const fim=tr.scrollWidth-tr.clientWidth;acc+=dir*dt*.028;const k=acc|0;if(k){tr.scrollLeft+=k;acc-=k}
if(tr.scrollLeft>=fim-1&&dir>0){dir=-1;segura(1800)}else if(tr.scrollLeft<=0&&dir<0){dir=1;segura(1800)}}
requestAnimationFrame(anda)};requestAnimationFrame(anda)});
$$('.cap').forEach(c=>{if(calmo)return;c.classList.add('anda');
const ease=x=>1-Math.pow(1-Math.min(1,Math.max(0,x)),3),cl=x=>Math.min(1,Math.max(0,x));
const vai=()=>{const r=c.getBoundingClientRect(),H=innerHeight;if(r.bottom<-H||r.top>H*1.5)return;
const t=cl(-r.top/Math.max(1,r.height-H)),e0=cl((H-r.top)/H),e=ease(t/.5),m=innerWidth<821;
c.style.setProperty('--cy',((1-e)*(m?16:14)*e0+(1-e0)*(m?18:16)).toFixed(2)+'%');
c.style.setProperty('--cx',((1-e)*(m?8:24)*e0+(1-e0)*(m?10:26)).toFixed(2)+'%');
c.style.setProperty('--cr',((1-e)*10).toFixed(1)+'px');
c.style.setProperty('--cs',(1.18-.18*e+t*.06).toFixed(3));
const ti=cl((t-.32)/.18),to=cl((t-.84)/.12);
c.style.setProperty('--ct',(ti*(1-to)).toFixed(3));c.style.setProperty('--cty',((1-ti)*40-to*30).toFixed(1)+'px');
c.style.setProperty('--co',(cl((t-.2)/.25)).toFixed(3));
c.style.setProperty('--cn',(cl((t-.82)/.18)).toFixed(3))};
addEventListener('scroll',vai,{passive:true});addEventListener('resize',vai);vai()});
if(matchMedia('(hover:none)').matches){$$('.tira-trilho').forEach(tr=>{const o=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('cor',e.isIntersecting)),{root:tr,rootMargin:'0px -42% 0px -42%'});$$('.tq',tr).forEach(q=>o.observe(q))});
const oc=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('cor',e.isIntersecting)),{rootMargin:'-45% 0px -45% 0px'});$$('.cap').forEach(c=>oc.observe(c));}
$$('.case-som').forEach(b=>{const v=b.parentNode.querySelector('video');b.addEventListener('click',()=>{v.src||(v.src=v.dataset.src);const on=v.muted;v.muted=!on;if(on)v.play().catch(()=>{});b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',on?b.dataset.on:b.dataset.off)})});
$$('.case-hero video').forEach(v=>{if(calmo)return;new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){v.src||(v.src=v.dataset.src);v.play().catch(()=>{})}else v.pause()}),{rootMargin:'40% 0px'}).observe(v)});
$$('.case-bloco').forEach(b=>{const ba=b.querySelector('.ba');if(!ba)return;const r=ba.querySelector('input'),d=ba.querySelector('.ba-d'),a=ba.querySelector('.ba-a img');r.addEventListener('input',()=>ba.style.setProperty('--x',r.value+'%'));b.querySelectorAll('.ba-bt').forEach(t=>t.addEventListener('click',()=>{const c=t.dataset.par;d.src='/img/mindroads/vfx_'+c+'_depois.webp';a.src='/img/mindroads/vfx_'+c+'_antes.webp';b.querySelectorAll('.ba-bt').forEach(o=>{o.classList.toggle('ativo',o===t);o.setAttribute('aria-pressed',o===t)})}))});
quadro();
})();
(()=>{const m=document.querySelector('.mc4');if(!m)return;
const fs=[...m.querySelectorAll('.d-f')],ds=[...m.querySelectorAll('.d-dot')],pp=m.querySelector('.d-pp'),n=m.querySelector('.d-n'),t=m.querySelector('.d-t');
const calmo=matchMedia('(prefers-reduced-motion: reduce)').matches;let i=0,tm=null,tocando=!calmo,visivel=false;
const vai=k=>{i=(k+fs.length)%fs.length;fs.forEach((f,j)=>{f.classList.toggle('on',j===i);f.setAttribute('aria-hidden',j!==i)});ds.forEach((d,j)=>d.setAttribute('aria-current',j===i));n.textContent=String(i+1).padStart(2,'0');t.textContent=fs[i].dataset.cap};
const ciclo=()=>{clearTimeout(tm);if(tocando&&visivel)tm=setTimeout(()=>{vai(i+1);ciclo()},i===0?3000:2400)};
const rot=()=>{pp.textContent=tocando?m.dataset.pausa:m.dataset.toca;pp.setAttribute('aria-pressed',!tocando)};
pp.addEventListener('click',()=>{tocando=!tocando;rot();ciclo()});
ds.forEach((d,j)=>d.addEventListener('click',()=>{vai(j);ciclo()}));
new IntersectionObserver(l=>l.forEach(e=>{visivel=e.isIntersecting;ciclo()}),{threshold:.4}).observe(m);
vai(0);rot();})();

/* faixa lateral: setas */
document.querySelectorAll('.faixa-w').forEach(w=>{const f=w.querySelector('.faixa'),a=w.querySelector('.fx-ant'),p=w.querySelector('.fx-prox');if(!f)return;
const passo=()=>Math.max(f.clientWidth*.8,240),upd=()=>{a.disabled=f.scrollLeft<4;p.disabled=f.scrollLeft+f.clientWidth>=f.scrollWidth-4};
a.onclick=()=>f.scrollBy({left:-passo(),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
p.onclick=()=>f.scrollBy({left:passo(),behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
f.addEventListener('scroll',upd,{passive:true});f.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){p.click();e.preventDefault()}if(e.key==='ArrowLeft'){a.click();e.preventDefault()}});upd()});
/* capítulos: abre um, fecha os outros */
(()=>{const caps=[...document.querySelectorAll('.tcap')];if(!caps.length)return;
const abre=(c,rola)=>{caps.forEach(o=>{const on=o===c&&!o.classList.contains('aberto')||(o===c&&rola==='hash');o.classList.toggle('aberto',on);o.querySelector('.cap-bt').setAttribute('aria-expanded',on);o.querySelector('.cap-corpo').hidden=!on});
 if(c.classList.contains('aberto')){c.querySelectorAll('video[data-src]').forEach(v=>{v.load&&v.load()});requestAnimationFrame(()=>{const k=c.querySelector('.cap-corpo'),hd=(document.querySelector('header')||{offsetHeight:68}).offsetHeight||68;window.scrollTo({top:k.getBoundingClientRect().top+scrollY-hd,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})})}};
caps.forEach(c=>c.querySelector('.cap-bt').addEventListener('click',()=>abre(c)));
const h=location.hash&&document.querySelector(location.hash);if(h&&h.classList.contains('tcap'))abre(h,'hash')})();
/* subitens: abas */
document.querySelectorAll('.sub').forEach(w=>{const bs=[...w.querySelectorAll('[role=tab]')];const vai=b=>{bs.forEach(o=>{const on=o===b;o.setAttribute('aria-selected',on);o.tabIndex=on?0:-1;document.getElementById(o.getAttribute('aria-controls')).hidden=!on})};
bs.forEach((b,i)=>{b.onclick=()=>vai(b);b.onkeydown=e=>{const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){const n=bs[(i+d+bs.length)%bs.length];vai(n);n.focus();e.preventDefault()}}})});
/* recalcula as setas quando um painel fica visível */
document.addEventListener('click',e=>{if(e.target.closest('[role=tab],.cap-bt'))setTimeout(()=>document.querySelectorAll('.faixa').forEach(f=>f.dispatchEvent(new Event('scroll'))),60)});
